import { describe, it, expect, vi } from "vitest";
import { teach } from "../lib/alfred/engine";
import { teacherProvider } from "../lib/alfred/provider.server";
import { commandCategories } from "../lib/command-catalog";
import { speechCategories } from "../lib/speech-practice";
import pages from "../lib/teacher-map-catalog.json";
const p = ["Estou começando", "Viagem", "10 minutos", "Pronúncia"];
describe("Alfred", () => {
  for (const group of commandCategories)
    for (const cmd of group.commands)
      it(cmd, () => {
        const r = teach(cmd, p);
        expect(r.answer.length).toBeGreaterThan(8);
        expect(r.answer).not.toMatch(/undefined|Não consegui identificar/);
      });
  for (const c of speechCategories)
    it("prática de " + c.name, () => {
      const r = teach("Quero conversar sobre " + c.name, p);
      expect(r.state.dialog.length).toBeGreaterThan(0);
      expect(teach("That sounds interesting.", p, r.state).answer).not.toBe(r.answer);
    });
  for (const l of ["a1", "a2", "b1", "b2", "c1", "c2"])
    it("tradução em " + l, () => {
      const pair = Object.entries(pages).find(([k]) => k.startsWith(l + "/"))![1][0]!;
      expect(teach("Traduza: " + pair[0], p).answer).toContain(pair[1]);
    });
  for (const q of [
    "Me explica o to be",
    "Quando eu uso am, is e are?",
    "Qual a diferença entre is e are?",
    "Como expressar ser e estar?",
    "Quero praticar o verbo tobe",
  ])
    it(q, () => expect(teach(q, p).state.topic).toBe("to-be"));
  it("preserva exercício após dica, dúvida e tradução", () => {
    let r = teach("Me ensina o simpel past", p);
    const task = r.state.task!;
    expect(r.state.topic).toBe("past");
    for (const msg of [
      "Dica",
      "Não entendi",
      "Mais fácil",
      "Explica de novo",
      "Menu",
      "Por hoje é só",
      "Continuar de onde parei",
      "Traduza: coffee",
    ]) {
      r = teach(msg, p, r.state);
      expect(r.state.task).toEqual(task);
    }
    r = teach("nada", p, r.state);
    expect(r.state.attempts).toBe(1);
    r = teach(task.accepted[0]!, p, r.state);
    expect(r.state.solved).toBe(1);
    expect(teach("Sair", p, r.state).state.task).toBeNull();
  });
  it("mantém significado e evita falso positivo", () => {
    expect(teach("I has a car.", p).answer).toContain("I have a car.");
    expect(teach("Corrija: She has a car.", p).answer).toContain("ajuste seguro");
  });
  it("muda de assunto durante um exercício", () => {
    const r = teach("Simple Past", p);
    const next = teach("Mudar de assunto para to be", p, r.state);
    expect(next.state.topic).toBe("to-be");
    expect(next.state.task).not.toEqual(r.state.task);
  });
  it("faz cinco rodadas e aceita as respostas", () => {
    let r = teach(commandCategories[9]!.commands[5]!, p);
    for (let i = 0; i < 5; i++) r = teach(r.state.task!.accepted[0]!, p, r.state);
    expect(r.state.solved).toBe(5);
    expect(r.state.task).toBeNull();
  });
  it("responde fora da base e funciona sem rede", async () => {
    const spy = vi.spyOn(globalThis, "fetch");
    try {
      const r = await teacherProvider({}).reply("Qual a massa de Marte?", p);
      expect(r.answer).toContain("Não consegui identificar");
      expect(spy).not.toHaveBeenCalled();
    } finally {
      spy.mockRestore();
    }
  });
  it("usa o perfil no plano", () => {
    const r = teach("Plano de estudos", p);
    for (const v of p.slice(1)) expect(r.answer).toContain(v);
  });
});
