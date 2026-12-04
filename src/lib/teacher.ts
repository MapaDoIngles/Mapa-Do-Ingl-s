import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";
import type { Memory } from "./alfred/engine";

const short = z.string().max(500);
const exerciseSchema = z.object({
  prompt: short,
  accepted: z.array(short).max(64),
  hint: short,
  reason: short,
});
const state = z.object({
  queue: z.array(exerciseSchema).max(10).optional(),
  topic: short,
  difficulty: z.number().int().min(0).max(2),
  turn: z.number().int().nonnegative().max(10000000),
  attempts: z.number().int().nonnegative(),
  solved: z.number().int().nonnegative(),
  seen: z.array(short).max(30),
  errors: z.array(short).max(20),
  task: exerciseSchema.nullable(),
  dialog: z.array(short).max(8),
  awaiting: short,
  intent: short,
});
const input = z.object({
  profile: z.array(z.string().max(100)).length(4),
  message: z.string().trim().min(1).max(5000),
  state: state.optional(),
});
const windows = new Map<string, { start: number; count: number }>();
function allowed(client: string, now: number) {
  const bucket = windows.get(client);
  if (bucket && now - bucket.start < 60000) return ++bucket.count <= 40;
  for (const [id, b] of windows) if (now - b.start >= 60000) windows.delete(id);
  if (windows.size >= 4096) return false;
  windows.set(client, { start: now, count: 1 });
  return true;
}
export const askTeacher = createServerFn({ method: "POST" })
  .inputValidator(input)
  .handler(async ({ data }): Promise<{ answer?: string; state?: Memory; error?: string }> => {
    if (!allowed(getRequestIP() || "local", Date.now()))
      return { error: "Faça uma pequena pausa e tente novamente em um minuto." };
    const { teacherProvider } = await import("./alfred/provider.server");
    return teacherProvider(process.env).reply(data.message, data.profile, data.state);
  });
