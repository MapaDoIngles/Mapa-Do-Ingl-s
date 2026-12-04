import { askTeacher } from "../lib/teacher";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpen, Headphones, Library, LockKeyhole, Map, MessagesSquare, Mic } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Área de estudos · Mapa do Inglês" }] }),
  component: Study,
});

const sections = [
  { title: "O Professor", icon: MessagesSquare, detail: "Prepare sua aula personalizada." },
  { title: "360 Mapas Falados", icon: Map, detail: "Pratique as expressões dos mapas com áudio.", premium: true },
  { title: "Mapas do Inglês Falado", icon: Library, detail: "Explore ritmo, reduções e entonação.", premium: true },
  { title: "Treino de Fala", icon: Headphones, detail: "Ouça expressões e repita no seu ritmo." },
  { title: "200 Comandos", icon: Mic, detail: "Escolha um pedido para levar ao professor." },
  { title: "Guia de Uso", icon: BookOpen, detail: "Organize seus dez minutos de prática." },
];
const questions = [
  ["Quanto de inglês você sabe?", "Estou começando", "Entendo, mas não falo", "Consigo conversar", "Avançado"],
  ["Qual é seu objetivo?", "Trabalho", "Viagem", "Estudo", "Morar fora", "Interesse pessoal"],
  ["Quanto tempo tem por dia?", "5 minutos", "10 minutos", "15 minutos", "30 minutos"],
  ["O que quer praticar primeiro?", "Fala", "Compreensão", "Gramática", "Vocabulário", "Pronúncia"],
];
const topics = ["família", "rotina", "aeroporto", "hotel", "restaurante", "compras", "trabalho", "reuniões", "estudo", "transporte", "saúde", "esportes", "tecnologia", "lazer", "clima", "cidade", "casa", "viagens", "comida", "profissões"];
const prompts = [
  ["Conversa", "Faça uma pergunta por vez sobre"],
  ["Correção", "Peça uma frase minha e corrija todos os erros sobre o tema"],
  ["Gramática", "Explique uma estrutura com exemplos sobre"],
  ["Vocabulário", "Ensine três expressões úteis sobre"],
  ["Pronúncia", "Mostre como pronunciar uma expressão sobre"],
  ["Trabalho", "Simule uma conversa entre colegas sobre"],
  ["Viagens", "Crie uma situação de viagem envolvendo"],
  ["Entrevistas", "Faça uma pergunta de entrevista sobre"],
  ["Escrita", "Proponha uma mensagem curta para escrever sobre"],
  ["Desafios", "Prepare um quiz de tradução sobre"],
];
const cards = [
  ["Hello, how are you?", "Olá, como vai?"],
  ["Could you speak more slowly?", "Você poderia falar mais devagar?"],
  ["Where is the boarding gate?", "Onde fica o portão de embarque?"],
  ["I'd like to check in.", "Gostaria de fazer o check-in."],
  ["Could I have the menu, please?", "Pode me trazer o cardápio, por favor?"],
  ["What time does the meeting start?", "Que horas começa a reunião?"],
];
const button = "rounded-xl border px-4 py-3 text-left hover:bg-muted focus-visible:ring-2";

function Study() {
  const [section, open] = useState("");
  const [answers, answer] = useState<string[]>([]);
  const [draft, write] = useState("");
  const [category, filter] = useState("");
  const [query, search] = useState("");
  const [card, selectCard] = useState(0);
  const [notice, notify] = useState("");
  function navigate(title: string) {
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
    notify("");
    open(title);
  }
  function listen(rate: number) {
    if (!("speechSynthesis" in window)) return notify("A leitura em voz alta está indisponível neste navegador.");
    speechSynthesis.cancel();
    const phrase = new SpeechSynthesisUtterance(cards[card][0]);
    phrase.lang = "en-US";
    phrase.rate = rate;
    phrase.onerror = () => notify("O aparelho não conseguiu reproduzir o áudio.");
    speechSynthesis.speak(phrase);
  }
  const [access, setAccess] = useState("");
  const [messages, setMessages] = useState<Array<{role:"assistant"|"user";content:string}>>([]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  async function send() {
    const content = draft.trim();
    if (!content || pending) return;
    const history = [...messages, {role:"user" as const, content}];
    setPending(true);
    setError("");
    try {
      const result = await askTeacher({data:{access, profile:answers, messages:history.slice(-16)}});
      if (result.answer) {
        setMessages([...history, {role:"assistant",content:result.answer}]);
        write("");
      } else setError(result.error || "Tente novamente.");
    } catch { setError("Falha de conexão. Tente novamente."); }
    finally {setPending(false);}
  }
  const question = questions[answers.length];
  const premium = sections.some(item => item.title === section && item.premium) || section === "Conversa por voz";
  return <main className="mx-auto min-h-screen max-w-5xl px-5 py-8 md:px-10">
    <header className="mb-10 flex items-center justify-between border-b pb-5">
      <button onClick={() => navigate("")} className="font-display text-2xl font-bold">Mapa do <span className="text-primary">Inglês</span></button>
      {section && <button className={button} onClick={() => navigate("")}>Voltar ao início</button>}
    </header>
    <h1 className="mb-6 font-display text-4xl font-bold">{section || "Sua área de estudos"}</h1>
    {!section && <div className="grid gap-4 sm:grid-cols-2">{sections.map(({title, detail, icon: Icon, premium}) =>
      <button key={title} onClick={() => navigate(title)} className="rounded-2xl border bg-card p-6 text-left shadow-sm transition hover:border-primary">
        <Icon aria-hidden className="mb-4 text-primary"/><span className="block text-xl font-bold">{title}</span>
        <span className="mt-1 block text-muted-foreground">{detail}</span>{premium && <span className="mt-3 block text-sm">🔒 Plano Fluência</span>}
      </button>)}</div>}
    {premium && <section className="space-y-4 rounded-2xl border p-6"><LockKeyhole/><h2 className="text-xl font-bold">Plano Fluência</h2><p>Inclui conversa por voz e as duas bibliotecas de mapas falados. A ativação de compras ainda está em preparação.</p></section>}
    {section === "O Professor" && <section className="space-y-4">{question ? <>
      <p>Pergunta {answers.length + 1} de 4</p><h2 className="text-2xl font-semibold">{question[0]}</h2>
      <div className="flex flex-wrap gap-3">{question.slice(1).map(choice => <button className={button} key={choice} onClick={() => answer([...answers, choice])}>{choice}</button>)}</div>
      {answers.length > 0 && <button className={button} onClick={() => answer(answers.slice(0,-1))}>Anterior</button>}
    </> : <><p>{answers.join(" · ")}</p><button className={button} onClick={() => answer([])}>Editar perfil</button>
      <label className="block">Chave de acesso do aluno<input type="password" className={button} value={access} onChange={e=>setAccess(e.target.value)} /></label><div aria-live="polite">{messages.map((message,i)=><p key={i} className="my-3 whitespace-pre-wrap"><b>{message.role==="user"?"Você":"Professor"}</b> · {message.content}</p>)}</div><label className="block">Sua pergunta<textarea maxLength={5000} disabled={pending} className="mt-2 block w-full rounded-xl border p-4" value={draft} onChange={e => write(e.target.value)}/></label>
      <p className="text-sm">A OpenAI processa sua mensagem e suas preferências de estudo para responder.</p><button className={button} disabled={pending || !draft.trim()} onClick={send}>{pending?"Respondendo…":"Enviar mensagem"}</button><p role="status">{error}</p>
      <button className={button} onClick={() => navigate("Conversa por voz")}>🔒 Conversar por voz</button></>}</section>}
    {section === "Treino de Fala" && <section className="space-y-5 rounded-2xl border p-6"><p>Expressão {card+1} de {cards.length}</p>
      <h2 className="text-3xl font-semibold" lang="en">{cards[card][0]}</h2><p>{cards[card][1]}</p>
      <div className="flex flex-wrap gap-2">{[[1,"Ouvir"],[0.7,"Ouvir devagar"]].map(([rate,label]) => <button key={label} className={button} onClick={() => listen(Number(rate))}>{label}</button>)}</div>
      <div className="flex gap-3"><button className={button} disabled={!card} onClick={() => selectCard(card-1)}>Anterior</button><button className={button} disabled={card===cards.length-1} onClick={() => selectCard(card+1)}>Próxima</button></div><p role="status">{notice}</p></section>}
    {section === "200 Comandos" && <section className="space-y-4"><div className="flex flex-wrap gap-3"><input aria-label="Buscar comando" placeholder="Buscar comando" className={button} value={query} onChange={e => search(e.target.value)}/>
      <select className={button} aria-label="Categoria" value={category} onChange={e => filter(e.target.value)}><option value="">Todas as categorias</option>{prompts.map(([name]) => <option key={name}>{name}</option>)}</select></div>
      <div className="grid gap-3 sm:grid-cols-2">{prompts.filter(([name]) => !category || name===category).flatMap(([name, prompt]) => topics.map(topic => ({name, text:prompt+" "+topic+"."}))).filter(item => item.text.toLocaleLowerCase().includes(query.toLocaleLowerCase())).map(item => <button key={item.text} className={button} onClick={() => {write(item.text);navigate("O Professor")}}><small className="block text-primary">{item.name}</small>{item.text}</button>)}</div></section>}
    {section === "Guia de Uso" && <ol className="list-decimal space-y-4 pl-6"><li>Escolha um mapa do seu material e leia os exemplos por dois minutos.</li><li>Use o questionário do professor para definir seu objetivo.</li><li>Escolha um comando para preparar sua pergunta sobre o tema.</li><li>No Treino de Fala, ouça uma expressão e repita em voz alta. Use a velocidade lenta quando precisar.</li><li>Reserve oito minutos para praticar e anote uma expressão para revisar amanhã.</li></ol>}
  </main>;
}
