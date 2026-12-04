import { askTeacher } from "../lib/teacher";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Compass, BookOpen, Headphones, Library, LockKeyhole, Map, MessagesSquare, Mic } from "lucide-react";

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
  ["Could I try this on?", "Posso experimentar isto?"],
  ["Which platform do I need?", "Em qual plataforma devo embarcar?"],
  ["Is breakfast included?", "O café da manhã está incluído?"],
  ["I need to change my reservation.", "Preciso alterar minha reserva."],
  ["How far is the station?", "A estação fica a que distância?"],
  ["Could you spell that?", "Você poderia soletrar?"],
  ["I'll have the same, please.", "Vou querer o mesmo, por favor."],
  ["Would Tuesday work for you?", "Terça-feira seria bom para você?"],
  ["Is there a pharmacy nearby?", "Tem uma farmácia aqui perto?"],
  ["I've just arrived.", "Acabei de chegar."],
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
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState(0);
  const [attempt, setAttempt] = useState("");
  const [hint, setHint] = useState("");
  const [lesson, showLesson] = useState(true);
  const exercises = [
    {text:"Como você diria seu nome?", example:"My name is Ana.", pattern:/^(my name is|my name's|i am|i'm) [a-zÀ-ÿ][a-zÀ-ÿ '-]*[.!]?$/i, tip:"Comece com My name is e escreva seu nome."},
    {text:"Como você diria que é do Brasil?", example:"I'm from Brazil.", pattern:/^(i am|i'm) from brazil[.!]?$/i, tip:"Use I am from ou I'm from antes do país."},
    {text:"Como diria que gosta de música?", example:"I like music.", pattern:/^i (like|love|enjoy) music[.!]?$/i, tip:"Use I like e acrescente a palavra music."},
  ];
  useEffect(() => {
    try {
      const state = JSON.parse(localStorage.getItem("mdi.study.v1") || "{}");
      if (Array.isArray(state.answers) && state.answers.length <= 4 && state.answers.every((v:unknown,i:number)=>typeof v==="string" && questions[i].slice(1).includes(v))) answer(state.answers);
      if (Number.isInteger(state.step) && state.step >= 0 && state.step <= 3) setStep(state.step);
      if (Number.isInteger(state.card) && state.card >= 0 && state.card < cards.length) selectCard(state.card);
    } catch { /* Storage may be unavailable. */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) try { localStorage.setItem("mdi.study.v1",JSON.stringify({answers,step,card})); } catch { /* Keep the session usable. */ }
  }, [ready,answers,step,card]);
  function checkPractice() {
    if (!exercises[step].pattern.test(attempt.trim().replaceAll("’","'"))) return setHint(exercises[step].tip);
    setStep(step+1); setAttempt(""); setHint("");
  }
  const question = questions[answers.length];
  const premium = sections.some(item => item.title === section && item.premium) || section === "Conversa por voz";
  return <main className="atlas">
    <header className="atlas-bar"><button className="atlas-brand" onClick={()=>navigate("")}><Compass size={29}/> Mapa do Inglês</button>
      {section ? <button className="atlas-back" onClick={()=>navigate("")}>← Início</button> : <span>Área de estudos</span>}</header>
    {!section ? <>
      <div className="atlas-heading"><h1>Seu espaço de estudo</h1><span>Plano Prática</span></div>
      <section className="atlas-cover"><div><small>O PROFESSOR</small><h2>Inglês em<br/><em>conversa.</em></h2>
      <p>{step===3 ? "Sua prática de apresentação está concluída. Leve uma nova pergunta ao professor." : "Pratique uma apresentação em inglês, uma frase de cada vez."}</p>
      <button onClick={()=>{showLesson(step<3);navigate("O Professor")}}>{step===3?"Abrir o professor":step || answers.length?"Continuar a aula":"Começar minha aula"} <ArrowRight size={18}/></button></div>
      <aside className="atlas-sheet"><small>CADERNO DE CONVERSAÇÃO</small><span lang="en">Hello,<br/><i>I'm Ana.</i></span><p>Olá, sou a Ana.</p><div>Apresentações · A1</div></aside></section>
      <div className="atlas-progress"><strong>Seu progresso</strong><span>Apresentações · {step}/3 exercícios</span><progress value={step} max={3} aria-label="Progresso em apresentações"/></div>
      <h2 className="atlas-sub">Pratique agora</h2><div className="atlas-grid">{sections.slice(3).map(({title,detail,icon:Icon})=><button key={title} onClick={()=>navigate(title)}><Icon/><strong>{title}</strong><span>{detail}</span><ArrowRight size={17}/></button>)}</div>
      <h2 className="atlas-sub">Biblioteca de mapas</h2><div className="atlas-library">{sections.filter(s=>s.premium).map(({title,detail,icon:Icon})=><button key={title} onClick={()=>navigate(title)}><Icon/><div><strong>{title}</strong><p>{detail}</p></div><small><LockKeyhole size={13}/> Fluência</small></button>)}</div>
    </> : <h1 className="atlas-title">{section}</h1>}
    {premium && <section className="space-y-4 rounded-2xl border p-6"><LockKeyhole/><h2 className="text-xl font-bold">Plano Fluência</h2><p>Inclui conversa por voz e as duas bibliotecas de mapas falados. A ativação de compras ainda está em preparação.</p></section>}
    {section === "O Professor" && <section className="space-y-4">{question ? <>
      <p className="atlas-kicker">Seu perfil · {answers.length + 1} de 4</p><progress aria-label="Perfil" value={answers.length+1} max={4}/><h2 className="text-2xl font-semibold">{question[0]}</h2>
      <div className="flex flex-wrap gap-3">{question.slice(1).map(choice => <button className={button} key={choice} onClick={() => answer([...answers, choice])}>{choice}</button>)}</div>
      {answers.length > 0 && <button className={button} onClick={() => answer(answers.slice(0,-1))}>Anterior</button>}
    </> : <><p>{answers.join(" · ")}</p><button className={button} onClick={() => answer([])}>Editar perfil</button>
      <div className="flex flex-wrap gap-2"><button className={button} aria-pressed={lesson} onClick={()=>showLesson(true)}>Aula guiada</button><button className={button} aria-pressed={!lesson} onClick={()=>showLesson(false)}>Perguntar à IA</button></div>{lesson ? <div className="atlas-work"><small>APRESENTAÇÕES · A1</small>{step<3 ? <><h2>{exercises[step].text}</h2><p>Exemplo · {exercises[step].example}</p><form onSubmit={e=>{e.preventDefault();checkPractice()}}><label>Sua resposta em inglês<input autoComplete="off" value={attempt} onChange={e=>setAttempt(e.target.value)}/></label><button disabled={!attempt.trim()}>Conferir resposta</button></form><p role="status">{hint || "Exercício "+(step+1)+" de 3"}</p></> : <><h2>Apresentação concluída</h2><p>Você praticou nome, origem e preferências.</p><button className={button} onClick={()=>{setStep(0);setHint("");}}>Praticar novamente</button></>}</div> : <><label className="block">Chave de acesso do aluno<input type="password" className={button} value={access} onChange={e=>setAccess(e.target.value)} /></label><div aria-live="polite">{messages.map((message,i)=><p key={i} className="my-3 whitespace-pre-wrap"><b>{message.role==="user"?"Você":"Professor"}</b> · {message.content}</p>)}</div><label className="block">Sua pergunta<textarea maxLength={5000} disabled={pending} className="mt-2 block w-full rounded-xl border p-4" value={draft} onChange={e => write(e.target.value)}/></label>
      <p className="text-sm">A OpenAI processa sua mensagem e suas preferências de estudo para responder.</p><button className={button} disabled={pending || !draft.trim()} onClick={send}>{pending?"Respondendo…":"Enviar mensagem"}</button><p role="status">{error}</p>
      <button className={button} onClick={() => navigate("Conversa por voz")}>🔒 Conversar por voz</button></>}</>}</section>}
    {section === "Treino de Fala" && <section className="space-y-5 rounded-2xl border p-6"><p>Expressão {card+1} de {cards.length}</p>
      <h2 className="text-3xl font-semibold" lang="en">{cards[card][0]}</h2><p>{cards[card][1]}</p>
      <div className="flex flex-wrap gap-2">{[[1,"Ouvir"],[0.7,"Ouvir devagar"]].map(([rate,label]) => <button key={label} className={button} onClick={() => listen(Number(rate))}>{label}</button>)}</div>
      <div className="flex gap-3"><button className={button} disabled={!card} onClick={() => selectCard(card-1)}>Anterior</button><button className={button} disabled={card===cards.length-1} onClick={() => selectCard(card+1)}>Próxima</button></div><p role="status">{notice}</p></section>}
    {section === "200 Comandos" && <section className="space-y-4"><div className="flex flex-wrap gap-3"><input aria-label="Buscar comando" placeholder="Buscar comando" className={button} value={query} onChange={e => search(e.target.value)}/>
      <select className={button} aria-label="Categoria" value={category} onChange={e => filter(e.target.value)}><option value="">Todas as categorias</option>{prompts.map(([name]) => <option key={name}>{name}</option>)}</select></div>
      <div className="grid gap-3 sm:grid-cols-2">{prompts.filter(([name]) => !category || name===category).flatMap(([name, prompt]) => topics.map(topic => ({name, text:prompt+" "+topic+"."}))).filter(item => item.text.toLocaleLowerCase().includes(query.toLocaleLowerCase())).map(item => <button key={item.text} className={button} onClick={() => {write(item.text);showLesson(false);navigate("O Professor")}}><small className="block text-primary">{item.name}</small>{item.text}</button>)}</div></section>}
    {section === "Guia de Uso" && <ol className="list-decimal space-y-4 pl-6"><li>Escolha um mapa do seu material e leia os exemplos por dois minutos.</li><li>Use o questionário do professor para definir seu objetivo.</li><li>Escolha um comando para preparar sua pergunta sobre o tema.</li><li>No Treino de Fala, ouça uma expressão e repita em voz alta. Use a velocidade lenta quando precisar.</li><li>Reserve oito minutos para praticar e anote uma expressão para revisar amanhã.</li></ol>}
  </main>;
}
