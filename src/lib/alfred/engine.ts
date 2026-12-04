import pages from "../teacher-map-catalog.json" with { type: "json" };
import { lessons } from "../teacher-lessons.ts";
import { speechCategories as categories } from "../speech-practice.ts";
import { commandCategories } from "../command-catalog.ts";
import {
  conversation,
  travel,
  work,
  interview,
  pronunciation,
  writing,
  correctionGuides,
  scenarios,
} from "./material.ts";

export const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/[^a-z0-9' ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const match = (s: string, alias: string) => (" " + s + " ").includes(" " + norm(alias) + " ");
const dictionary = new Map<string, Set<string>>();
function index(a: string, b: string) {
  const k = norm(a);
  if (!dictionary.has(k)) dictionary.set(k, new Set());
  dictionary.get(k)!.add(b);
}
for (const pair of [
  ...Object.values(pages).flat(),
  ...categories.flatMap((c) => [...c.phrases, ...c.words]),
]) {
  const [en, pt] = pair;
  if (en && pt) {
    index(en, pt);
    index(pt, en);
  }
}
const commands = commandCategories.flatMap((c, group) =>
  c.commands.map((cmd, i) => {
    const [before, after] = cmd.split(/\[[^\]]+\]/);
    return { group, i, exact: norm(cmd), before: norm(before!), after: norm(after || "") };
  }),
);
const advanced = [
  [
    "inversion",
    "inversão|inversion|never have",
    "Inversão enfática",
    "Depois de Never em posição inicial, anteponha o auxiliar ao sujeito.",
    "Never have I seen such a thing. — Nunca vi algo assim.",
    "Never ___ I seen such a thing.",
    "have",
  ],
  [
    "hedging",
    "hedging|atenuação|cautela acadêmica",
    "Cautela na escrita",
    "Use may, appears to ou suggests para limitar a força de uma afirmação.",
    "The evidence suggests a link. — As evidências sugerem uma ligação.",
    "The policy ___ have helped. (talvez)",
    "may",
  ],
  [
    "register",
    "registro formal|formal e informal|registro linguístico",
    "Registro",
    "Adapte o pedido à relação entre os interlocutores.",
    "Could you clarify that point? — Você poderia esclarecer esse ponto?",
    "___ you clarify that point? (pedido com could)",
    "could",
  ],
  [
    "idioms",
    "idiomas figurados|expressoes idiomaticas|idioms",
    "Expressões idiomáticas",
    "Break the ice significa aliviar a tensão inicial de um encontro.",
    "A joke helped break the ice. — Uma piada ajudou a descontrair.",
    "A joke helped break the ___.",
    "ice",
  ],
  [
    "slang",
    "girias|slang|americano e britanico",
    "Registro regional",
    "Na conversa informal britânica, mate pode significar amigo. Nos EUA, buddy é comum.",
    "Thanks, mate! — Valeu, amigo!",
    "Complete com o termo britânico: Thanks, ___!",
    "mate",
  ],
  [
    "counterfactual",
    "terceira condicional|third conditional|segunda e terceira",
    "Hipóteses no passado",
    "Use if + past perfect e would have + particípio para imaginar outro resultado.",
    "If I had known, I would have called. — Se eu soubesse, teria ligado.",
    "If I ___ known, I would have called.",
    "had",
  ],
  [
    "cohesion",
    "conectores|coesao|conectivos",
    "Coesão",
    "Use however para contraste e therefore para consequência.",
    "It was late. However, we stayed. — Era tarde. Mesmo assim, ficamos.",
    "Complete com however: It was late. ___, we stayed.",
    "however",
  ],
].map(([id, aliases, title, explanation, example, prompt, answer]) => ({
  id: id!,
  aliases: aliases!.split("|"),
  title: title!,
  explanation: explanation!,
  examples: [example!],
  exercise: { prompt: prompt!, answer: answer!, accepted: [answer!], hint: explanation! },
}));
const topics = [...lessons, ...advanced];
const aliases: Record<string, string[]> = {
  "to-be": ["is e are", "is ou are", "am is e are", "ser e estar", "i am", "verbo tobe"],
  past: ["simple passt", "simpel past", "passado simple"],
  present: ["simple presnt", "simpel present"],
  modals: ["can e can't"],
};
// Allow one insertion, deletion or substitution in a long term of a multi-word alias.
function nearWord(a: string, b: string) {
  if (a === b) return true;
  if (Math.min(a.length, b.length) < 4 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0,
    j = 0,
    edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++edits > 1) return false;
    if (a.length >= b.length) i++;
    if (b.length >= a.length) j++;
  }
  return edits + a.length - i + b.length - j <= 1;
}
const subjectIndex = topics.flatMap((t) =>
  [t.title, ...t.aliases, ...(aliases[t.id] || [])].map((a) => ({
    topic: t,
    key: norm(a),
    words: norm(a).split(" "),
  })),
);
function findTopic(query: string) {
  const words = query.split(" ");
  const scores = new Map<string, number>();
  for (const item of subjectIndex) {
    const score = match(query, item.key)
      ? item.key.length + 30
      : item.words.length > 1 &&
          words.some((_, i) => item.words.every((w, j) => nearWord(w, words[i + j] || "")))
        ? item.key.length
        : 0;
    if (score) scores.set(item.topic.id, Math.max(score, scores.get(item.topic.id) || 0));
  }
  const sorted = [...scores].sort((a, b) => b[1] - a[1]);
  return sorted[0] && sorted[0][1] !== sorted[1]?.[1]
    ? topics.find((t) => t.id === sorted[0]![0])
    : undefined;
}
const grammarIds =
  "to-be present do-does continuous past irregular future perfect perfect for-since quantifiers prepositions pronouns comparison modals must conditional counterfactual passive reported".split(
    " ",
  );
const vocabCats = [4, 27, 5, 19, 23, 21, 3, 30, 28, 18, 12, 25, 31, 33, 23, 23, 25, 27, 15, 0];
const corpus = (s: string) => categories.find((c) => match(s, c.name));
const level = (profile: string[]) =>
  /avan|c[12]/i.test(profile[0] || "") ? 2 : /consigo|[bB][12]/.test(profile[0] || "") ? 1 : 0;
export type Task = { prompt: string; accepted: string[]; hint: string; reason: string };
export type Memory = {
  queue?: Task[] | undefined;
  topic: string;
  difficulty: number;
  turn: number;
  attempts: number;
  solved: number;
  seen: string[];
  errors: string[];
  task: Task | null;
  dialog: string[];
  awaiting: string;
  intent: string;
};
export function initial(p: string[]): Memory {
  return {
    topic: "",
    difficulty: level(p),
    turn: 0,
    attempts: 0,
    solved: 0,
    seen: [],
    errors: [],
    task: null,
    dialog: [],
    awaiting: "",
    intent: "",
  };
}
const simplify = (s: string) =>
  norm(s)
    .replace(/\bi'm\b/g, "i am")
    .replace(/\bcan't\b/g, "cannot")
    .replace(/\bdon't\b/g, "do not")
    .replace(/\bdoesn't\b/g, "does not")
    .replace(/\bdidn't\b/g, "did not")
    .replace(/\byou're\b/g, "you are");
const corrections: [RegExp, string, string][] = [
  [/\b(I|you|we|they) has\b/i, "$1 have", "Com I, you, we e they usamos have."],
  [/\b(he|she|it) have\b/i, "$1 has", "No presente afirmativo, he, she e it pedem has."],
  [/\b(he|she|it) don't\b/i, "$1 doesn't", "Na terceira pessoa, use doesn't."],
  [/\b(I|we|they|you) doesn't\b/i, "$1 don't", "Com esse sujeito, a negativa usa don't."],
  [/\bI (?:is|are)\b/i, "I am", "O presente de be com I é am."],
  [/\b(we|they|you) is\b/i, "$1 are", "Com esse sujeito, use are."],
  [/\b(he|she|it) are\b/i, "$1 is", "Com esse sujeito, use is."],
  [/\bdidn't went\b/i, "didn't go", "Did já marca o passado. Depois dele, use go."],
  [/\bdoesn't likes\b/i, "doesn't like", "Depois de does, o verbo fica na forma base."],
  [/\bI am agree\b/i, "I agree", "Agree já é verbo e dispensa am."],
  [/\bI have (\d{1,2}) years old\b/i, "I am $1 years old", "Para idade em inglês, use be."],
  [/\bdepends of\b/i, "depends on", "Depend pede a preposição on."],
  [/\bmore better\b/i, "better", "Better já expressa o comparativo."],
];
function correction(s: string) {
  for (const [pattern, replacement, why] of corrections)
    if (pattern.test(s)) return { text: s.replace(pattern, replacement), why };
  return null;
}
function payload(s: string) {
  return s
    .replace(/^.*?[:：]\s*/, "")
    .replace(
      /^(?:(?:por favor|me)\s+)*(?:traduza|traduzir|traduz|translate|corrija|corrige|revise|como (?:se )?(?:diz|fala)|o que (?:significa|quer dizer))\s*/i,
      "",
    )
    .replace(/\s+(?:em|para o?) (?:inglês|ingles|português)\??$/i, "")
    .replace(/^[“"'\[]+|[”"'\]]+$/g, "")
    .trim();
}
function categoryTask(i: number, turn: number, reverse = false, format = "translate"): Task {
  const cat = categories[i]!,
    pair = cat.phrases[turn % cat.phrases.length]!;
  const [q, a] = reverse ? [pair[0], pair[1]] : [pair[1], pair[0]];
  const words = a.split(/\s+/);
  const prompt =
    format === "order"
      ? "Organize as palavras: " + [...words.slice(1), words[0]].join(" / ")
      : format === "choice"
        ? "Qual tradução corresponde a “" +
          q +
          "”? A) " +
          a +
          " B) " +
          cat.phrases[(turn + 1) % cat.phrases.length]![reverse ? 1 : 0]
        : "Traduza: " + q;
  return {
    prompt,
    accepted: [a, ...(dictionary.get(norm(q)) || []), ...(format === "choice" ? ["A"] : [])],
    hint: "A resposta começa com " + a.slice(0, 2) + "…",
    reason: pair.join(" — "),
  };
}
export function teach(raw: string, p: string[], previous?: Memory) {
  const s = norm(raw)
      .replace(/\b(en[r]?tendi|entendi)\b/g, "entendi")
      .replace(/\b(exersicio|exercicioo)\b/g, "exercicio")
      .replace(/\b(simpel|simples?e) past\b/g, "simple past"),
    m = previous ? structuredClone(previous) : initial(p);
  m.turn++;
  m.intent = "respond";
  const result = (answer: string) => ({ answer, state: m });
  const pending = (t: Task) => {
    m.task = t;
    m.dialog = [];
    m.awaiting = "";
    m.attempts = 0;
    m.intent = "exercise";
    return result(t.prompt);
  };
  const record = (title: string) => {
    m.seen = [...new Set([...m.seen, title])].slice(-30);
  };
  const ask = (mode: string, prompt: string) => {
    m.intent = mode;
    m.awaiting = mode;
    return result(prompt);
  };
  const talk = (line: string) => {
    const [first, ...rest] = line.split("|");
    m.task = null;
    m.queue = [];
    m.awaiting = "";
    m.dialog = [...rest, "Acrescente um detalhe em inglês: quando, onde ou por quê?"];
    m.intent = "conversation";
    return result(first!);
  };
  if (m.task && m.task.accepted.some((a) => simplify(a) === simplify(raw))) {
    m.solved++;
    if (m.solved % 3 === 0) m.difficulty = Math.min(2, m.difficulty + 1);
    const why = m.task.reason;
    m.task = null;
    const next = m.queue?.shift();
    if (next) {
      pending(next);
      return result("Isso! " + why + "\n\n" + next.prompt);
    }
    return result(
      ["Isso! ", "Muito bem. ", "Você acertou. "][m.solved % 3] +
        why +
        " Quer praticar outro exemplo?",
    );
  }
  const cmd =
    commands.find((c) => c.exact === s) ??
    commands.find(
      (c) =>
        c.before.length >= 9 && s.startsWith(c.before + " ") && (!c.after || s.endsWith(c.after)),
    );
  const g = cmd?.group,
    i = cmd?.i ?? 0;
  const topicId =
    g === 2
      ? grammarIds[i]
      : g === 9
        ? (
            {
              2: "present",
              3: "irregular",
              6: "prepositions",
              8: "comparison",
              14: "phrasal",
              15: "future",
            } as Record<number, string>
          )[i]
        : undefined;
  const topic = topics.find((t) => t.id === topicId) ?? findTopic(s);
  const current = topics.find((t) => t.id === m.topic);
  const selected = topic ?? current;
  const goalCat = /viagem|morar/i.test(p[1] || "") ? 16 : /trabalho/i.test(p[1] || "") ? 22 : 11;
  const cat = corpus(s);
  const challengeCat: Record<number, number> = { 0: 0, 1: 3, 4: 11, 9: 0, 12: 16, 13: 32, 16: 33 };
  const ci =
    g === 9 && challengeCat[i] !== undefined
      ? challengeCat[i]!
      : cat
        ? categories.indexOf(cat)
        : goalCat;

  const pageRef = s.match(/\b(a1|a2|b1|b2|c1|c2) (?:pagina |mapa )?(\d{1,3})\b/);
  if (pageRef) {
    const entries = (pages as Record<string, string[][]>)[pageRef[1] + "/" + pageRef[2]];
    if (!entries)
      return result(
        "Qual página desse nível você está estudando? Não encontrei esse número no catálogo.",
      );
    record(pageRef[1]!.toUpperCase() + " · " + pageRef[2]);
    return result(
      entries
        .slice(0, m.difficulty + 2)
        .map((pair) => pair.join(" — "))
        .join("\n"),
    );
  }
  const review = () =>
    m.seen.length
      ? "Você praticou " + m.seen.join(", ") + "."
      : "Podemos começar com uma frase da sua rotina.";
  if (cmd) m.awaiting = "";
  if (cmd || /^(sair|mudar de assunto|trocar de assunto)/.test(s)) m.queue = [];
  if (/^menu\b/.test(s))
    return result("Escolha uma prática: conversa, gramática, tradução, pronúncia ou quiz.");
  if (/^por hoje e so/.test(s)) {
    m.intent = "pause";
    return result(review() + " Amanhã, tente escrever uma frase de memória e peça uma revisão.");
  }
  if (/^sair\b/.test(s)) {
    m.task = null;
    m.dialog = [];
    m.awaiting = "";
    m.intent = "end";
    return result("Prática encerrada. Qual assunto você quer explorar depois?");
  }
  if (/^dica\b|^uma pista/.test(s))
    return result(
      m.task?.hint ??
        (m.dialog.length
          ? "Comece com uma frase sobre você e acrescente um detalhe."
          : "Qual exercício você quer praticar?"),
    );
  if (/^continu/.test(s) && current && !m.task && !m.dialog.length)
    return pending({ ...current.exercise, reason: current.explanation });
  if (/^continu/.test(s))
    return result(
      m.task?.prompt ??
        m.dialog[0] ??
        (current
          ? current.exercise.prompt + " Peça um exercício para praticar."
          : "Que assunto você gostaria de retomar?"),
    );
  if (/^mais facil|^mais dificil|aumentar a dificuldade/.test(s)) {
    m.difficulty = Math.max(0, Math.min(2, m.difficulty + (/facil/.test(s) ? -1 : 1)));
    return result(
      m.task
        ? m.task.hint + " " + m.task.prompt
        : "Vamos praticar. " + (selected?.examples[0] ?? categories[ci]!.phrases[0]!.join(" — ")),
    );
  }
  if (/^nao entendi|^explica de novo/.test(s))
    return result(
      selected
        ? selected.examples[m.turn % selected.examples.length] +
            " Observe: " +
            selected.explanation +
            (m.task ? " Agora tente: " + m.task.prompt : "")
        : m.task
          ? m.task.reason + " Tente novamente: " + m.task.prompt
          : "Qual palavra ou frase ficou difícil?",
    );
  if (/mudar de assunto|trocar de assunto/.test(s)) {
    m.topic = "";
    m.awaiting = "";
    m.task = null;
    m.dialog = [];
    if (!topic && !cat) return result("Que assunto você quer estudar agora?");
  }
  if (/plano (de |para )?(estudo|revisao)|plano semanal/.test(s) && (g === undefined || g === 9)) {
    m.intent = "plan";
    const minutes = Math.max(5, Math.min(60, parseInt(p[2] || "10", 10) || 10));
    const read = Math.max(1, Math.floor(minutes / 4)),
      check = Math.max(1, Math.floor(minutes / 5));
    return result(
      "Para " +
        p[2] +
        " por dia, com foco em " +
        p[3] +
        " e objetivo de " +
        p[1] +
        ": use " +
        read +
        " min para ler, " +
        (minutes - read - check) +
        " min para praticar e " +
        check +
        " min para conferir.\n\n" +
        [
          "Apresente-se",
          "Pratique vocabulário de " + p[1],
          "Transforme uma frase em pergunta",
          "Conte algo no passado",
          "Simule uma conversa",
          "Refaça os exercícios difíceis",
          "Revise sem consultar o material",
        ]
          .map((a, j) => j + 1 + ". " + a)
          .join("\n"),
    );
  }
  if (/erros que eu|pontos fracos.*conversa|revisao de tudo|revisar erros/.test(s)) {
    if (m.errors.length) {
      const id = m.errors.at(-1);
      const t = topics.find((x) => x.id === id);
      if (t) return pending({ ...t.exercise, reason: t.explanation });
    }
    return result(review() + " Você concluiu " + m.solved + " atividade(s).");
  }
  if (m.awaiting === "category" && cat && !cmd) {
    m.awaiting = "";
    record(cat.name);
    return pending(categoryTask(ci, m.turn));
  }
  if (g === 0 || g === 5 || g === 6 || g === 7) {
    const lines = g === 0 ? conversation : g === 5 ? travel : g === 6 ? work : interview;
    record(raw.match(/\[(.*?)\]/)?.[1] ?? commandCategories[g]!.name);
    return talk(lines[i]!);
  }
  if (g === 4) {
    record("pronúncia");
    return i === 0 || i === 7 ? ask("sound", pronunciation[i]!) : result(pronunciation[i]!);
  }
  if (g === 8) {
    record("escrita");
    if (i === 13)
      return pending({
        prompt: writing[i]!,
        accepted: ["I have a reservation", "I have a booking"],
        hint: "Comece com I have…",
        reason: "Reservation e booking significam reserva.",
      });
    return ask(i < 2 ? "translate" : "correct", writing[i]!);
  }
  if (g === 3) {
    if (i === 14 || i === 15) {
      const l = topics.find((t) => t.id === (i === 14 ? "make-do" : "say-tell"))!;
      return result(l.explanation + " " + l.examples.join("\n"));
    }
    if (i === 16)
      return result(
        "Escolha pelo sentido: a skilled teacher (habilidoso), an excellent meal (excelente), a kind friend (gentil).",
      );
    if (i === 19) return ask("category", "Qual categoria de vocabulário você quer revisar?");
    const c = categories[vocabCats[i]!]!;
    record(c.name);
    if (i === 18) return pending(categoryTask(15, m.turn));
    return result(
      c.name +
        "\n" +
        [...c.words.map(([en, pt]) => [en, pt]), ...c.phrases]
          .slice(0, /dez/.test(s) ? 10 : 5)
          .map((x) => x.join(" — "))
          .join("\n"),
    );
  }
  if (g === 1 && correctionGuides[i] && i !== 11) return ask("correct", correctionGuides[i]!);
  if (g === 1 && i === 11)
    m.queue = [
      ["He like tea.", "He likes tea."],
      ["Does she likes it?", "Does she like it?"],
      ["They works here.", "They work here."],
      ["I goes home.", "I go home."],
    ].map(([prompt, a]) => ({
      prompt: "Corrija: " + prompt,
      accepted: [a!],
      hint: "Confira o sujeito e o auxiliar.",
      reason: a!,
    }));
  if (g === 1 && i === 11)
    return pending({
      prompt: correctionGuides[11]!,
      accepted: ["She doesn't work"],
      hint: "Troque o auxiliar.",
      reason: "He, she e it usam doesn't.",
    });
  if ((g === 1 && [12].includes(i)) || (g === 9 && i === 7))
    return pending({
      prompt: i === 11 ? "Encontre o erro: She don't work here." : "Corrija: I didn't went home.",
      accepted: i === 11 ? ["She doesn't work here"] : ["I didn't go home"],
      hint: "Confira a forma do auxiliar e do verbo.",
      reason: "Does marca a terceira pessoa; did marca o passado.",
    });
  if (g === 1 && i === 2) return talk(conversation[3]!);
  if (g === 1 && i === 13) {
    const l = topics.find((t) => t.id === "do-does")!;
    return result(l.explanation + " " + l.examples.join(" "));
  }
  if (g === 1 && !/erros que eu/.test(s))
    return ask(
      "correct",
      "Escreva a frase em inglês que deseja revisar. Vou observar " +
        (raw.match(/\[(.*?)\]/)?.[1] ?? "a estrutura da frase") +
        ".",
    );
  const trans =
    /^(traduza|traduz|como (se )?(diz|fala)|o que (significa|quer dizer)|translate)/.test(s);
  const corr = /^(corrija|corrige|revise)/.test(s);
  if (
    trans ||
    corr ||
    m.awaiting === "translate" ||
    m.awaiting === "correct" ||
    m.awaiting === "sound"
  ) {
    const mode = trans ? "translate" : corr ? "correct" : m.awaiting;
    m.awaiting = "";
    const phrase = payload(raw);
    m.intent = mode;
    if (mode === "translate") {
      const found = dictionary.get(norm(phrase));
      return result(
        found
          ? [...found].slice(0, 4).join(" / ")
          : "Ainda não encontrei uma tradução confiável para esse trecho. Qual é a palavra principal?",
      );
    }
    if (mode === "sound") {
      const w = categories.flatMap((c) => c.words).find((w) => norm(w[0]) === norm(phrase));
      return result(
        w
          ? w[0] + " — " + w[1] + ". Pronúncia aproximada: " + w[2]
          : "Qual outra palavra do treino de fala você quer praticar?",
      );
    }
    const fix = correction(phrase);
    return result(
      fix
        ? fix.text +
            "\n\n" +
            fix.why +
            (/car\b/i.test(phrase)
              ? " What color is your car?"
              : " Tente usar essa estrutura em outra frase.")
        : "Não identifiquei um ajuste seguro nessa frase. Qual trecho você quer examinar?",
    );
  }
  if (topic) {
    m.topic = topic.id;
    record(topic.title);
  }
  if (g === 2 && i === 8)
    return result(
      "Use Simple Past com um momento passado e concluído: I saw her yesterday. Use Present Perfect para uma experiência ligada ao presente: I have seen her before.",
    );
  if (g === 9 && i === 10) return talk(conversation[m.turn % conversation.length]!);
  if (g === 9 && i === 12) return talk(travel[m.turn % travel.length]!);
  if (g === 9 && i === 6)
    return pending({
      prompt: "We meet ___ Monday. A) at B) on C) in",
      accepted: ["B", "on", "B on"],
      hint: "Para dias da semana, use on.",
      reason: "On Monday indica o dia.",
    });
  if (g === 9 && i === 4)
    return pending({
      prompt: "Every morning, I ___ up at seven. (acordar)",
      accepted: ["wake", "get"],
      hint: "O verbo forma uma expressão com up.",
      reason: "Wake up significa acordar; get up significa levantar.",
    });
  if (g === 9 && i === 15)
    return pending({
      prompt: "Traduza: Eu vou ligar para você amanhã.",
      accepted: [
        "I will call you tomorrow",
        "I'll call you tomorrow",
        "I am going to call you tomorrow",
      ],
      hint: "Use will ou going to.",
      reason: "I will call you tomorrow. — Vou ligar para você amanhã.",
    });
  const exercise =
    /outro exemplo|outra atividade|complete (um |o )?dialogo|transforme|exerc|quiz|desafio|teste|atividade|praticar vocabulario/.test(
      s,
    ) || g === 9;
  if (exercise) {
    if (g === 9 && (i === 5 || i === 9))
      m.queue = Array.from({ length: i === 5 ? 4 : 9 }, (_, j) =>
        categoryTask(ci, m.turn + j + 1, m.difficulty > 0),
      );
    if (/complete (um |o )?dialogo/.test(s))
      return pending({
        prompt: "A: Thank you! B: You're ___.",
        accepted: ["welcome"],
        hint: "Começa com w.",
        reason: "You're welcome significa de nada.",
      });
    if (/negativa|em pergunta/.test(s)) {
      const q = /pergunta/.test(s);
      return pending({
        prompt: "Transforme She works here em " + (q ? "pergunta." : "negativa."),
        accepted: [q ? "Does she work here?" : "She doesn't work here."],
        hint: "Use does e o verbo base.",
        reason: "Does leva a marca da terceira pessoa.",
      });
    }
    if (
      selected &&
      (!cat || topic) &&
      !g &&
      m.solved &&
      selected.examples.length &&
      m.turn % 2 === 0
    ) {
      const pair = selected.examples[m.turn % selected.examples.length]!.split(" — ");
      if (pair[1])
        return pending({
          prompt: "Traduza para o inglês: " + pair[1],
          accepted: [pair[0]!],
          hint: "Comece com " + pair[0]!.split(" ")[0],
          reason: selected.explanation,
        });
    }
    if (selected && (!cat || topic) && (!g || topic))
      return pending({ ...selected.exercise, reason: selected.explanation });
    record(categories[ci]!.name);
    return pending(
      categoryTask(
        ci,
        m.turn,
        m.difficulty > 0,
        /reorganiz|organize/.test(s)
          ? "order"
          : /alternativa|multipla/.test(s)
            ? "choice"
            : "translate",
      ),
    );
  }
  const scenario = scenarios.find(([terms]) => terms.split("|").some((term) => match(s, term)));
  if (scenario) {
    record(scenario[0].split("|")[0]!);
    return talk(scenario[1]);
  }
  if ((cat && !topic) || /convers|simule|falando da|se apresentar/.test(s)) {
    record(categories[ci]!.name);
    const pairs = categories[ci]!.phrases;
    return talk(
      (pairs.find((x) => x[0].includes("?"))?.[0] ??
        "How would you use “" + pairs[0]![0] + "” in a sentence?") + "|Can you give me an example?",
    );
  }
  if (topic && /exemplos?/.test(s) && !m.task && g !== 2) return result(topic.examples.join("\n"));
  if (topic) {
    m.intent = "explain";
    const n = m.difficulty === 0 ? 1 : topic.examples.length;
    const goalExample =
      topic.id === "to-be"
        ? goalCat === 16
          ? "I am at the airport. — Estou no aeroporto."
          : goalCat === 22
            ? "We are in a meeting. — Estamos em uma reunião."
            : "I am a student. — Sou estudante."
        : "";
    const focus =
      p[3] === "Fala" || p[3] === "Pronúncia"
        ? "Leia o exemplo em voz alta antes de responder."
        : p[3] === "Compreensão"
          ? "Leia primeiro em inglês e confira o sentido em português."
          : "";
    const answer = [topic.explanation, ...topic.examples.slice(0, n), goalExample, focus]
      .filter(Boolean)
      .join("\n\n");
    if (m.task) return result(answer + "\n\nQuando quiser retomar: " + m.task.prompt);
    m.task = { ...topic.exercise, reason: topic.explanation };
    m.attempts = 0;
    return result(answer + "\n\n" + m.task.prompt);
  }
  if (/exemplos?/.test(s) && current) return result(current.examples.join("\n"));
  if (m.task) {
    m.attempts++;
    if (m.topic) m.errors = [...new Set([...m.errors, m.topic])].slice(-20);
    if (m.attempts >= 2) m.difficulty = Math.max(0, m.difficulty - 1);
    return result(
      "A resposta prevista neste exercício é diferente. " +
        (m.attempts > 1 ? m.task.reason : m.task.hint) +
        " Tente novamente.",
    );
  }
  const fix = correction(raw);
  if (m.dialog.length) {
    const next = m.dialog.shift()!;
    return result((fix ? fix.text + " — " + fix.why + "\n\n" : "") + next);
  }
  if (fix)
    return result(
      fix.text +
        "\n\n" +
        fix.why +
        (/car\b/i.test(raw)
          ? " What color is your car?"
          : " Como você usaria essa estrutura em outra frase?"),
    );
  if (/^(sim|quero|vamos)$/.test(s) && m.solved)
    return pending(categoryTask(ci, m.turn, m.difficulty > 0));
  if (/^(oi|ola|hello|hi)$/.test(s))
    return result(
      (m.turn % 2 ? "Olá! " : "Oi! ") + "Qual situação você gostaria de praticar em inglês hoje?",
    );
  return result(
    "Não consegui identificar o assunto com segurança. Você quer traduzir uma expressão, revisar uma frase ou estudar uma regra? Se puder, mande um exemplo.",
  );
}
