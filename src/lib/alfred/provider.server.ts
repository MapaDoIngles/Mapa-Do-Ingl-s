import { teach, type Memory } from "./engine";

export interface TeacherProvider {
  reply(message: string, profile: string[], state?: Memory): Promise<ReturnType<typeof teach>>;
}
const local: TeacherProvider = {
  async reply(message, profile, state) {
    return teach(message, profile, state);
  },
};
// Compatible chat-completions endpoint. The local engine always owns exercise state.
export function teacherProvider(env: Record<string, string | undefined>): TeacherProvider {
  if (
    env["TEACHER_MODE"] !== "external" ||
    !env["AI_API_KEY"] ||
    !env["AI_MODEL"] ||
    !env["AI_BASE_URL"] ||
    env["AI_PROVIDER"] !== "compatible"
  )
    return local;
  return {
    async reply(message, profile, state) {
      const fallback = await local.reply(message, profile, state);
      if (
        fallback.state.intent !== "explain" ||
        !fallback.state.topic ||
        fallback.state.dialog.length
      )
        return fallback;
      try {
        const url = new URL(env["AI_BASE_URL"]!.replace(/\/$/, "") + "/chat/completions");
        if (url.protocol !== "https:") return fallback;
        const response = await fetch(url, {
          method: "POST",
          redirect: "error",
          signal: AbortSignal.timeout(
            Math.min(30000, Math.max(1000, Number(env["AI_TIMEOUT"]) || 8000)),
          ),
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + env["AI_API_KEY"],
          },
          body: JSON.stringify({
            model: env["AI_MODEL"],
            messages: [
              {
                role: "system",
                content:
                  "Reformule a explicação pedagógica fornecida em português para um estudante brasileiro. Preserve os exemplos e o significado.",
              },
              { role: "user", content: fallback.answer },
            ],
            max_tokens: 450,
          }),
        });
        if (response.ok) {
          const answer = (await response.json()).choices?.[0]?.message?.content;
          if (typeof answer === "string" && answer.trim())
            return { ...fallback, answer: answer.slice(0, 4000) };
        }
      } catch {
        /* Local teaching remains available. */
      }
      return fallback;
    },
  };
}
