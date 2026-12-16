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
  try {
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent", {
      method: "POST",
      signal: AbortSignal.timeout(30000),
      headers: {"x-goog-api-key": key, "Content-Type": "application/json"},
      body: JSON.stringify({
        systemInstruction: {parts: [{text: instruction}]},
        contents: data.messages.map(message => ({
          role: message.role === "assistant" ? "model" : "user",
          parts: [{text: message.content}],
        })),
        generationConfig: {maxOutputTokens: 650, thinkingConfig: {thinkingBudget: 0}},
      }),
    });
    if (response.status === 429) return {error:"O limite de uso do Gemini foi atingido. Tente novamente mais tarde."};
    if (!response.ok) throw new Error();
    const parts = (await response.json()).candidates?.[0]?.content?.parts;
    const answer = parts?.map((part: {text?: string}) => part.text ?? "").join("").trim();
    if (!answer) throw new Error();
    return {answer};
  } catch {return {error:"O serviço de IA está indisponível. Tente novamente."};}
});

