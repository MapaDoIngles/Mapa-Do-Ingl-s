import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const input = z.object({
  consent: z.boolean(),
  language: z.enum(["pt", "es"]).optional(),
  profile: z.array(z.string().max(100)).length(4),
  messages: z.array(z.object({role: z.enum(["user","assistant"]), content: z.string().min(1).max(5000)})).min(1).max(16)
});

export const askTeacher = createServerFn({method:"POST"}).inputValidator(input).handler(async ({data}): Promise<{answer?: string; error?: string}> => {
  if (!data.consent) return {error: data.language === "es" ? "Se requiere tu permiso." : "É preciso autorizar o envio."};
  const key = process.env["GEMINI_FREE_API_KEY"];
  if (!key) return {error:"O professor está aguardando a configuração do Gemini."};
  const language = data.language === "es" ? "espanhol latino-americano" : "português brasileiro";
  const instruction = `Você é Alfred, o professor de inglês do Mapa do Inglês. Seu nome é Alfred. Explique, cumprimente e dê traduções em ${language}, mesmo que o perfil ou o histórico estejam em outro idioma. Preserve os exemplos e a prática em inglês. Adapte a aula ao nível, objetivo, tempo e dificuldade informados. Responda diretamente às dúvidas livres, corrija a frase inteira, aceite variantes válidas e explique o erro mais importante. Após uma dúvida lateral retome o exercício pendente. Uma pergunta por vez. Não invente conteúdo de mapas. Perfil do aluno: ` + JSON.stringify(data.profile);
  const unavailable = (code: string) => ({error: data.language === "es"
    ? `El profesor no está disponible. Inténtalo de nuevo. (IA-${code})`
    : `O professor está indisponível. Tente novamente. (IA-${code})`});
  try {
    const signal = AbortSignal.timeout(30000);
    const headers = {"x-goog-api-key": key, "Content-Type": "application/json"};
    // Keep only the conversation provided for this request. Do not create stored interactions.
    const turns = data.messages[0]?.role === "assistant" ? data.messages.slice(1) : data.messages;
    if (turns.at(-1)?.role !== "user") return unavailable("INPUT");
    const inputTurns = turns.map(message => ({
      role: message.role === "assistant" ? "model" : "user",
      content: [{type: "text", text: message.content}],
    }));
    let response = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
      method: "POST", signal, headers,
      body: JSON.stringify({
        model: "models/gemini-3.5-flash-lite",
        store: false,
        system_instruction: instruction,
        input: turns.length === 1 ? turns[0]!.content : inputTurns,
        generation_config: {max_output_tokens: 650, thinking_level: "minimal"},
      }),
    });
    const fallback = response.status === 404;
    if (fallback) {
      response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent", {
        method: "POST", signal, headers,
        body: JSON.stringify({
          systemInstruction: {parts: [{text: instruction}]},
          contents: turns.map(message => ({
            role: message.role === "assistant" ? "model" : "user",
            parts: [{text: message.content}],
          })),
          generationConfig: {maxOutputTokens: 650, thinkingConfig: {thinkingBudget: 0}},
        }),
      });
    }
    if (response.status === 429) return {error:"O limite de uso do Gemini foi atingido. Tente novamente mais tarde."};
    if (!response.ok) return unavailable((fallback ? "F" : "G") + response.status);
    const result = await response.json();
    type Part = {type?: string; text?: string; thought?: boolean};
    type Step = {type: string; content?: Part[]};
    const parts: Part[] = fallback ? result.candidates?.[0]?.content?.parts ?? []
      : result.outputs ?? result.steps?.filter((step: Step) => step.type === "model_output")
          .flatMap((step: Step) => step.content ?? []) ?? [];
    const answer = (result.output_text || parts
      .filter(part => !part.thought && (fallback || part.type === "text"))
      .map(part => part.text ?? "").join("")).trim();
    return answer ? {answer} : unavailable("EMPTY");
  } catch {return unavailable("CONNECTION");}
});
