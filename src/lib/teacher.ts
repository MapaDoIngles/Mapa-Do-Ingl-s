import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { validFluencyToken } from "./fluency.server";

const input = z.object({
  access: z.string().max(256),
  fluencyToken: z.string().max(256).optional(),
  profile: z.array(z.string().max(100)).length(4),
  messages: z.array(z.object({role: z.enum(["user","assistant"]), content: z.string().min(1).max(5000)})).min(1).max(16)
});

export const askTeacher = createServerFn({method:"POST"}).inputValidator(input).handler(async ({data}): Promise<{answer?: string; error?: string}> => {
  const custom = Boolean(process.env["TEACHER_API_BASE_URL"] && process.env["TEACHER_API_KEY"] && process.env["TEACHER_MODEL"]);
  const key = custom ? process.env["TEACHER_API_KEY"] : process.env["OPENAI_API_KEY"];
  const endpoint = custom ? process.env["TEACHER_API_BASE_URL"]!.replace(/\/$/,"")+"/chat/completions" : "https://api.openai.com/v1/chat/completions";
  if (!key) return {error:"A conexão com o professor ainda aguarda configuração."};
  if (!(data.fluencyToken && await validFluencyToken(data.fluencyToken)) && (!process.env["TEACHER_ACCESS_KEY"] || data.access !== process.env["TEACHER_ACCESS_KEY"])) return {error:"Confira a chave de acesso ao professor."};
  const instruction = "Você é Alfred, o professor de inglês do Mapa do Inglês. Seu nome é Alfred. Explique em português com exemplos em inglês. Adapte a aula ao nível, objetivo, tempo e dificuldade informados. Responda diretamente às dúvidas livres, corrija a frase inteira, aceite variantes válidas e explique o erro mais importante. Após uma dúvida lateral retome o exercício pendente. Uma pergunta por vez. Não invente conteúdo de mapas. Perfil do aluno: " + JSON.stringify(data.profile);
  try {
    const response = await fetch(endpoint, {
      method:"POST", signal:AbortSignal.timeout(45000),
      headers:{Authorization:"Bearer " + key,"Content-Type":"application/json"},
      body:JSON.stringify({model:custom ? process.env["TEACHER_MODEL"] : (process.env["OPENAI_MODEL"] || "gpt-4o-mini"), messages:[{role:"system",content:instruction}, ...data.messages], ...(custom?{max_tokens:650}:{max_completion_tokens:650})})
    });
    if (!response.ok) throw new Error();
    const answer = (await response.json()).choices?.[0]?.message?.content;
    if (typeof answer !== "string" || !answer.trim()) throw new Error();
    return {answer};
  } catch {return {error:"O serviço de IA está indisponível. Tente novamente."};}
});