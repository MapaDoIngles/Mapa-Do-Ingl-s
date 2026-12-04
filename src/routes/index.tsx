import { askTeacher } from "../lib/teacher";
import * as Dialog from "@radix-ui/react-dialog";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { GraduationCap, BookOpen, LockKeyhole, FileAudio, MessageSquare, Mic, Sun, List, Volume2, VolumeX, ArrowLeft, CircleHelp, Check, ArrowRight, RotateCcw, Plus } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Área de estudos · Mapa do Inglês" }] }),
  component: Study,
});

const sections = [
  { title: "O Professor", icon: MessageSquare, detail: "Converse em inglês: ele corrige suas frases e explica em português." },
  { title: "360 Mapas Falados", icon: FileAudio, detail: "Os mapas do kit com áudio: ouça cada frase e pratique a pronúncia.", premium: true },
  { title: "Mapas do Inglês Falado", icon: Sun, detail: "Explore ritmo, reduções, entonação e reações naturais.", premium: true },
  { title: "Treino de Fala", icon: Mic, detail: "Ouça a pronúncia em inglês e repita no seu ritmo." },
  { title: "200 Comandos", icon: List, detail: "Pedidos prontos: é só tocar e levar ao professor." },
  { title: "Guia de Uso", icon: BookOpen, detail: "Como aproveitar em 10 minutos por dia." },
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

function ProgressiveItems({ count, batch = 12, className, renderItem }: { count: number; batch?: number; className?: string; renderItem: (index: number) => ReactNode }) {
  const [visible, setVisible] = useState(batch);
  const sentinel = useRef<HTMLButtonElement>(null);
  const shown = Math.min(visible, count);
  useEffect(() => {
    if (shown >= count || !sentinel.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) setVisible(n => Math.min(n + batch, count));
    }, { rootMargin: "180px 0px" });
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, [shown, count, batch]);
  return <>
    <div className={className}>{Array.from({ length: shown }, (_, i) => renderItem(i))}</div>
    {shown < count && <button ref={sentinel} type="button" onClick={() => setVisible(n => Math.min(n + batch, count))} className="w-full rounded-xl border py-3 text-xs font-semibold" style={{color:"var(--notebook-muted)"}}>Carregar mais · {shown} de {count}</button>}
  </>;
}

function Study() {
  const [section, open] = useState("");
  const [answers, answer] = useState<string[]>([]);
  const [draft, write] = useState("");
  const [category, filter] = useState("");
  const [mapPage, setMapPage] = useState<number | null>(null);
  const [mapZoom, setMapZoom] = useState(false);
  const [query, search] = useState("");
  const [card, selectCard] = useState(0);
  const [notice, notify] = useState("");
  const [muted, setMuted] = useState(false);
  const [backupNotice, setBackupNotice] = useState("");
  const backupInput = useRef<HTMLInputElement>(null);
  function navigate(title: string) {
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
    notify("");
    open(title);
  }
  function listen(rate: number) {
    if (muted) return notify("Ative o som no cabeçalho para ouvir.");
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
  const [pendingText, setPendingText] = useState("");
  const [introVisible, setIntroVisible] = useState(0);
  const [replyVisible, setReplyVisible] = useState(0);
  const [chatMenu, setChatMenu] = useState(false);
  const [fluencyOpen, setFluencyOpen] = useState(false);
  const fluencyTrigger = useRef<HTMLElement|null>(null);
  const chatScroll = useRef<HTMLDivElement>(null);
  async function send(value = draft) {
    const content = value.trim();
    if (!content || pending) return;
    if (!access.trim()) {write(content);setChatMenu(true);setError("Informe sua chave de acesso para conversar com o professor.");return;}
    setIntroVisible(4);setPendingText(content);
    const history = [...messages, {role:"user" as const, content}];
    setPending(true);
    setError("");
    try {
      const result = await askTeacher({data:{access, profile:answers, messages:history.slice(-16)}});
      if (result.answer) {
        setReplyVisible(0);
        setMessages([...history, {role:"assistant",content:result.answer}]);
        write("");
      } else setError(result.error || "Tente novamente.");
    } catch { setError("Falha de conexão. Tente novamente."); }
    finally {setPending(false);setPendingText("");}
  }
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState(0);
  const [attempt, setAttempt] = useState("");
  const [hint, setHint] = useState("");
  const [lesson, showLesson] = useState(false);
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
  function downloadBackup() {
    try {
      const url = URL.createObjectURL(new Blob([JSON.stringify({version:1, answers, step, card}, null, 2)], {type:"application/json"}));
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "mapa-do-ingles-progresso.json";
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setBackupNotice("Backup do progresso baixado.");
    } catch { setBackupNotice("Não foi possível baixar o backup."); }
  }
  async function restoreBackup(file: File) {
    try {
      if (file.size > 100000) throw Error("Arquivo inválido");
      const data = JSON.parse(await file.text());
      if (data.version !== 1 || !Array.isArray(data.answers) || data.answers.length > 4 ||
        !data.answers.every((v:unknown,i:number)=>typeof v==="string" && questions[i].slice(1).includes(v)) ||
        !Number.isInteger(data.step) || data.step < 0 || data.step > 3 ||
        !Number.isInteger(data.card) || data.card < 0 || data.card >= cards.length) throw Error("Backup inválido");
      answer(data.answers); setStep(data.step); selectCard(data.card);
      setBackupNotice("Progresso restaurado com sucesso.");
    } catch { setBackupNotice("Arquivo inválido. Selecione um backup deste aplicativo."); }
    finally { if (backupInput.current) backupInput.current.value = ""; }
  }
  function checkPractice() {
    if (!exercises[step].pattern.test(attempt.trim().replaceAll("’","'"))) return setHint(exercises[step].tip);
    setStep(step+1); setAttempt(""); setHint("");
  }
  const question = questions[answers.length];
  const premium = sections.some(item => item.title === section && item.premium) || section === "Conversa por voz";
  const chatActive = section === "O Professor" && !question && !lesson;
  const lastReply = messages[messages.length-1];
  const splitReply = (value:string) => value.split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean);
  const replyParts = lastReply?.role==="assistant" ? splitReply(lastReply.content) : [];
  useEffect(()=>{
    if (!chatActive || introVisible>=4) return;
    const timer = window.setTimeout(()=>setIntroVisible(n=>n+1), introVisible===0?650:950);
    return ()=>window.clearTimeout(timer);
  },[chatActive,introVisible]);
  useEffect(()=>{
    if (!chatActive || replyVisible>=replyParts.length) return;
    const timer = window.setTimeout(()=>setReplyVisible(n=>n+1),750);
    return ()=>window.clearTimeout(timer);
  },[chatActive,replyVisible,replyParts.length,lastReply]);
  useEffect(()=>{
    if(chatScroll.current) chatScroll.current.scrollTop=chatScroll.current.scrollHeight;
  },[chatActive,introVisible,replyVisible,messages,pending,pendingText,chatMenu]);
  function resetChat() {
    if(pending) return;
    if(messages.length && !window.confirm("Iniciar uma nova conversa? As mensagens atuais serão apagadas.")) return;
    setMessages([]);setIntroVisible(0);setReplyVisible(0);write("");setError("");
  }
  // Display the reference wording without changing saved profile values.
  if (section === "O Professor" && question) {
    const firstLabels = ["Nada", "Entendo, mas não falo", "Me viro", "Bastante"];
    return <main className="atlas teacher-onboarding">
      <header className="text-white shadow-sm" style={{background:"linear-gradient(180deg,var(--notebook-green),var(--notebook-green-dark))"}}>
        <div className="mx-auto flex min-h-14 max-w-[550px] items-center gap-2 px-4 py-2.5">
          <button type="button" aria-label={answers.length ? "Pergunta anterior" : "Voltar ao início"} onClick={()=>answers.length ? answer(answers.slice(0,-1)) : navigate("")} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 hover:bg-white/20">
            <ArrowLeft size={18}/>
          </button>
          <div className="min-w-0">
            <h1 className="font-display text-base font-extrabold leading-tight">Alex, seu professor</h1>
            <p className="text-[11px] leading-relaxed" style={{color:"var(--notebook-gold)"}}>Vamos nos conhecer primeiro</p>
          </div>
        </div>
      </header>
      <div className="mx-auto w-full max-w-[468px] px-4 pt-5 sm:pt-6">
        <section className="rounded-[22px] p-6" style={{background:"var(--notebook-white)",boxShadow:"0 4px 0 var(--notebook-shadow),0 8px 24px oklch(0.31 0.03 160 / .08)"}}>
          <p className="text-xs leading-relaxed" style={{color:"var(--notebook-muted)"}}>Pergunta {answers.length+1} de {questions.length}</p>
          <h2 className="mt-1 font-display text-[21px] font-extrabold leading-tight">{question[0]}</h2>
          {answers.length===0 && <p className="mt-2 text-xs leading-relaxed" style={{color:"var(--notebook-muted)"}}>Responda sem medo. Isso só serve para o professor falar do seu jeito.</p>}
          <div className="mt-5 grid gap-2.5">
            {question.slice(1).map((choice,i)=><button type="button" key={choice} className="min-h-11 w-full rounded-[14px] px-3.5 py-3 text-left text-[13px] leading-snug transition hover:brightness-95 focus-visible:ring-2" style={{background:"var(--notebook-tile)",color:"var(--notebook-ink)"}} onClick={()=>answer([...answers,choice])}>{answers.length===0 ? firstLabels[i] : choice}</button>)}
          </div>
          <div className="mt-6 flex items-center gap-1.5" role="img" aria-label={`Pergunta ${answers.length+1} de ${questions.length}`}>
            {questions.map((_,i)=><span key={i} className="h-2 rounded-full transition-all" style={{width:i===answers.length?20:8,background:i===answers.length?"var(--notebook-green)":"var(--notebook-shadow)"}}/>)}
          </div>
        </section>
        <p className="mx-auto mt-5 max-w-[320px] text-center text-xs leading-relaxed" style={{color:"var(--notebook-muted)"}}>São só 4 perguntas. Depois, você pode conversar com o professor.</p>
      </div>
    </main>;
  }
  function openFluency() {
    fluencyTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setFluencyOpen(true);
  }
  const fluencyModal = <Dialog.Root open={fluencyOpen} onOpenChange={setFluencyOpen}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[3px]" />
      <Dialog.Content
        className="fixed left-1/2 top-1/2 z-[51] max-h-[calc(100dvh-24px)] w-[calc(100%-32px)] max-w-[400px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[22px] bg-white p-6 text-[13px] leading-relaxed outline-none"
        style={{color:"oklch(0.28 0.045 190)",boxShadow:"0 4px 0 oklch(0.82 0.045 151),0 18px 60px oklch(0.29 0.045 190 / .18)"}}
        onCloseAutoFocus={e=>{e.preventDefault();fluencyTrigger.current?.focus();}}
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{color:"oklch(0.38 0.055 181)"}}>Plano Fluência</p>
        <Dialog.Title className="mt-1 font-display text-[19px] font-extrabold leading-tight">Converse com o professor por voz</Dialog.Title>
        <Dialog.Description className="sr-only">Conheça os recursos previstos para o Plano Fluência. Compra e ativação ainda estão em preparação.</Dialog.Description>
        <ul className="mt-4 space-y-2.5">
          <li className="flex items-start gap-2"><span aria-hidden="true">🎙️</span><span><strong>Fale em vez de digitar.</strong> O professor ouve, corrige e responde.</span></li>
          <li className="flex items-start gap-2"><span aria-hidden="true">🔊</span><span><strong>Ele responde falando</strong>, com voz americana no inglês e brasileira na explicação.</span></li>
          <li className="flex items-start gap-2"><span aria-hidden="true">🎧</span><span><strong>Modo conversa:</strong> o microfone reabre sozinho, como uma ligação.</span></li>
          <li className="flex items-start gap-2"><span aria-hidden="true">🗺️</span><span><strong>Mapas do Inglês Falado</strong> — gonna, wanna, entonação, reações e expressões naturais.</span></li>
          <li className="flex items-start gap-2"><span aria-hidden="true">📚</span><span><strong>360 mapas falados</strong> — os mapas do kit com áudio: ouça cada frase e pratique.</span></li>
        </ul>
        <div className="mt-5">
          <label htmlFor="fluency-preview-key" className="block text-xs font-semibold">Já comprou? Digite a chave do seu PDF</label>
          <div className="mt-2 flex items-center gap-2">
            <input id="fluency-preview-key" type="password" placeholder="Chave" disabled className="min-h-10 min-w-0 flex-1 rounded-full border border-black/15 px-3 text-sm disabled:bg-black/[.025]" />
            <button type="button" disabled className="min-h-10 shrink-0 rounded-full px-4 font-semibold text-white opacity-60" style={{background:"oklch(0.38 0.055 181)"}}>Liberar</button>
          </div>
          <button type="button" disabled className="mt-3 min-h-10 w-full rounded-full border border-black/15 px-3 font-semibold opacity-70" style={{boxShadow:"0 2px 0 oklch(0.82 0.045 151)"}}>Ainda não tenho — quero conhecer</button>
          <p className="mt-2 text-center text-[11px] leading-snug" style={{color:"oklch(0.47 0.026 177)"}}>Compra, ativação e recursos de voz em preparação.</p>
        </div>
        <Dialog.Close asChild><button type="button" className="mt-2 min-h-10 w-full rounded-full text-xs hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2" style={{color:"oklch(0.47 0.026 177)"}}>Agora não</button></Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
  if (section === "360 Mapas Falados") {
    const levels = [["A1","Fundação",73,"a1"],["A2","Construção",94,"a2"],["B1","Independente",107,"b1"],["B2","Natural",101,"b2"],["C1","Avançado",86,"c1"],["C2","Domínio",62,"c2"]] as const;
    const bonuses = [["100 Expressões",10,"expressoes"],["Pronúncia",10,"pronuncia"],["200 Frases",10,"frases"],["50 Exercícios",10,"exercicios"],["Viagem",10,"viagem"],["90 Dias",10,"90dias"]] as const;
    const level = levels.find(item=>item[0]===category);
    const bonus = bonuses.find(item=>item[0]===category);
    const selected = level?.[0] || bonus?.[0] || "A1";
    const label = level ? level[0]+" — "+level[1] : bonus?.[0] || "A1 — Fundação";
    const count = level?.[2] || bonus?.[1] || 73;
    const folder = level?.[3] || bonus?.[2] || "a1";
    const itemName = bonus ? "Página" : "Mapa";
    const id = (n:number) => String(n).padStart(3,"0");
    const asset = (n:number) => "/mapas/assets/"+folder+"/"+id(n);
    const pageLabel = (n:number) => itemName+" "+String(n).padStart(2,"0");
    const chip = (name:string) => <button key={name} type="button" aria-pressed={selected===name} onClick={()=>{filter(name);setMapPage(null);}} className="shrink-0 rounded-full px-3 py-2 text-xs font-semibold" style={{background:selected===name?"var(--notebook-green)":"var(--notebook-tile)",color:selected===name?"white":"var(--notebook-ink)"}}>{name}</button>;
    // Curated sample phrases from the supplied pages. Do not fabricate entries for other maps.
    const phraseIndex: Record<string, [string,string][]> = {
      "a1/1":[["How do you spell it?","Como se soletra?"],["It's spelled…","Soletre-se…"],["My name is Ana.","Meu nome é Ana."]],
      "a1/2":[["How do you spell…?","Como se soletra…?"],["Spell it, please.","Soletre, por favor."],["It's spelled…","Soletre-se…"],["With a capital A","Com A maiúsculo"],["Double L","Dois L"],["Coffee","Café"],["Book","Livro"],["Name","Nome"],["Email","E-mail"],["City","Cidade"]],
      "a2/1":[["I work every day.","Eu trabalho todo dia."],["She studies at night.","Ela estuda à noite."],["Water boils at 100°C.","A água ferve a 100°C."],["The sun rises in the east.","O sol nasce no leste."],["The bus leaves at 8.","O ônibus sai às 8."],["The class starts at 9.","A aula começa às 9."],["I drink coffee every morning.","Eu tomo café toda manhã."],["He lives in São Paulo.","Ele mora em São Paulo."],["We play soccer on Sundays.","Nós jogamos futebol aos domingos."],["My father works in a bank.","Meu pai trabalha em um banco."]],
      "expressoes/1":[["What's up?","E aí?"],["Long time no see!","Quanto tempo!"],["How's it going?","Como vai?"],["Take care!","Se cuida!"],["See you around!","A gente se vê!"],["Welcome!","Bem-vindo(a)!"],["Make yourself at home.","Fique à vontade."],["My pleasure!","O prazer é meu!"],["Have fun!","Divirta-se!"],["Good luck!","Boa sorte!"]],
      "frases/1":[["Hello, how are you?","Olá, como vai?"],["My name is…","Meu nome é…"],["Nice to meet you","Prazer em conhecer"],["Where are you from?","De onde você é?"],["I'm from Brazil","Sou do Brasil"],["What do you do?","O que você faz?"],["How old are you?","Quantos anos você tem?"],["This is my friend","Este é meu amigo"],["See you later","Até mais"],["Have a nice day","Tenha um bom dia"],["Good morning","Bom dia"],["Good afternoon","Boa tarde"],["Good evening","Boa noite"],["How are things?","Como vão as coisas?"],["Long time no see","Há quanto tempo"],["What's your name?","Qual é seu nome?"],["Where do you live?","Onde você mora?"],["Are you married?","Você é casado(a)?"],["Pleased to meet you","Encantado em conhecê-lo"],["Take care","Cuide-se"]]
,
      "a1/3":[["cat","gato"],["bed","cama"],["sit","sentar"],["hot","quente"],["cup","xícara"],["think","pensar"],["this","isto"],["know","saber"],["comb","pente"],["hour","hora"],["water","água"],["house","casa"]],
      "a1/4":[["zero","zero"],["one","um"],["two","dois"],["three","três"],["four","quatro"],["five","cinco"],["six","seis"],["seven","sete"],["eight","oito"],["nine","nove"],["ten","dez"],["eleven","onze"],["twelve","doze"],["thirteen","treze"],["fourteen","quatorze"],["fifteen","quinze"],["sixteen","dezesseis"],["seventeen","dezessete"],["eighteen","dezoito"],["nineteen","dezenove"],["twenty","vinte"],["How old are you?","Quantos anos você tem?"],["I have two cats.","Tenho dois gatos."],["I'm twelve.","Tenho doze anos."]],
      "a1/5":[["twenty","vinte"],["thirty","trinta"],["forty","quarenta"],["fifty","cinquenta"],["sixty","sessenta"],["seventy","setenta"],["eighty","oitenta"],["ninety","noventa"],["one hundred","cem"],["twenty-one","vinte e um"],["forty-two","quarenta e dois"],["sixty-seven","sessenta e sete"],["She is forty-two.","Ela tem quarenta e dois anos."]],
      "a2/2":[["he works","ele trabalha"],["she plays","ela joga"],["it rains","chove"],["goes","vai"],["watches","assiste"],["does","faz"],["He plays soccer.","Ele joga futebol."],["They study English.","Eles estudam inglês."],["She watches TV at night.","Ela assiste TV à noite."],["My sister goes to school by bus.","Minha irmã vai para a escola de ônibus."]],
      "a2/3":[["I don't like tea.","Eu não gosto de chá."],["He doesn't eat meat.","Ele não come carne."],["My brother doesn't play video games.","Meu irmão não joga videogame."],["I don't know.","Eu não sei."],["She doesn't drive.","Ela não dirige."],["We don't have time.","Nós não temos tempo."],["I don't like fish.","Eu não gosto de peixe."],["She doesn't play tennis.","Ela não joga tênis."],["They don't live here.","Eles não moram aqui."]],
      "a2/4":[["Do you like coffee?","Você gosta de café?"],["Does she work here?","Ela trabalha aqui?"],["Yes, I do.","Sim."],["No, I don't.","Não."],["Does it rain a lot here?","Chove muito aqui?"],["Do you speak English?","Você fala inglês?"],["Does he live near here?","Ele mora perto daqui?"],["Where do you work?","Onde você trabalha?"],["Yes, she does.","Sim."],["No, she doesn't.","Não."],["Yes, it does.","Sim."],["Do you live here?","Você mora aqui?"],["Does he play guitar?","Ele toca violão?"],["Do they work at night?","Eles trabalham à noite?"]],
      "a2/5":[["Do they work?","Eles trabalham?"],["Does he study?","Ele estuda?"],["What does your mother do?","O que sua mãe faz?"],["She's a nurse.","Ela é enfermeira."],["Do you understand?","Você entende?"],["Does it work?","Funciona?"],["What do you do?","O que você faz (da vida)?"]],
      "b1/1":[["She works from home.","Ela trabalha de casa."],["She usually works from home.","Ela geralmente trabalha de casa."],["He doesn't like coffee.","Ele não gosta de café."],["Do you live alone?","Você mora sozinho?"],["Water freezes at 0°C.","A água congela a 0°C."]],
      "b1/2":[["Did you go?","Você foi?"],["I didn't go.","Eu não fui."],["I saw her two days ago.","Eu a vi dois dias atrás."],["We went to Rio last year.","Fomos ao Rio no ano passado."],["Did you call me?","Você me ligou?"],["Yesterday I bought a new phone.","Ontem eu comprei um celular novo."]],
      "b1/3":[["I am working.","Eu estou trabalhando."],["right now","agora mesmo"],["these days","nestes dias"],["I'm studying now.","Estou estudando agora."],["They are playing outside.","Eles estão brincando lá fora."],["What are you doing?","O que você está fazendo?"],["She is cooking dinner right now.","Ela está cozinhando o jantar agora mesmo."]],
      "b1/4":[["I was watching TV.","Eu estava vendo TV."],["at 8 p.m. yesterday","ontem às 8 da noite"],["We were waiting for the bus.","Nós estávamos esperando o ônibus."],["It was raining.","Estava chovendo."],["What were you doing?","O que você estava fazendo?"],["At 10 p.m., they were sleeping.","Às 10 da noite, eles estavam dormindo."]],
      "b1/5":[["I was cooking…","Eu estava cozinhando…"],["…when she called.","…quando ela ligou."],["I was walking when I saw him.","Eu estava andando quando o vi."],["While I was sleeping, it rained.","Enquanto eu dormia, choveu."],["The lights went out while we were eating.","A luz acabou enquanto comíamos."],["He was reading when I arrived.","Ele estava lendo quando eu cheguei."]],
      "b2/1":[["I have been studying.","Eu venho estudando."],["I've been waiting for an hour.","Estou esperando há uma hora."],["for two hours","há duas horas"],["since 9 a.m.","desde as 9 da manhã"],["She's been working all day.","Ela está trabalhando o dia todo."],["How long have you been living here?","Há quanto tempo você mora aqui?"],["It has been raining since morning.","Está chovendo desde a manhã."],["I'm tired because I've been running.","Estou cansado porque estive correndo."]],
      "b2/2":[["I had eaten.","Eu tinha comido."],["When I arrived, the train had left.","Quando cheguei, o trem já tinha partido."],["She had already eaten.","Ela já tinha comido."],["I had never seen the sea before.","Eu nunca tinha visto o mar antes."],["They had left when we called.","Eles já tinham saído quando ligamos."],["By the time the movie started, we had bought popcorn.","Quando o filme começou, nós tínhamos comprado pipoca."]],
      "b2/3":[["I had been waiting.","Eu estava esperando havia um tempo."],["She was tired because she had been working.","Ela estava cansada porque tinha trabalhado muito."],["I had been waiting for an hour when she came.","Eu estava esperando havia uma hora quando ela chegou."],["They had been driving all night.","Eles tinham dirigido a noite toda."],["It had been raining, so the street was wet.","Tinha chovido, então a rua estava molhada."],["He had been running before he fell.","Ele estava correndo antes de cair."]],
      "b2/4":[["I will be working.","Eu estarei trabalhando."],["Will you be using the car tonight?","Você vai usar o carro hoje à noite?"],["This time tomorrow, I'll be flying.","Amanhã a essa hora estarei voando."],["She'll be sleeping at midnight.","Ela estará dormindo à meia-noite."],["Don't call at 8. I'll be driving.","Não ligue às 8. Estarei dirigindo."],["Next week we'll be lying on the beach.","Semana que vem estaremos deitados na praia."]],
      "b2/5":[["I will have finished.","Eu terei terminado."],["by June","até junho"],["by then","até lá"],["by the time you arrive","até você chegar"],["By June, I'll have finished the course.","Até junho, terei terminado o curso."],["She'll have left by 6.","Ela já terá saído às 6."],["By then, we'll have saved enough money.","Até lá, teremos juntado dinheiro suficiente."],["By next year, they will have built the bridge.","Até o ano que vem, eles terão construído a ponte."]],
      "c1/1":[["Never have I seen such a thing.","Nunca vi tal coisa."],["Not only did he lie, but he also…","Ele não só mentiu, como também…"],["formal","formal"],["emphatic","enfático"]],
      "c1/2":[["Hardly had I arrived when it started.","Mal cheguei e começou."],["No sooner had she left than he called.","Mal ela saiu, ele ligou."],["Rapid sequence of events","sequência rápida"]],
      "c1/3":[["It was John who called.","Foi o John que ligou."],["What I need is a break.","O que eu preciso é de uma pausa."],["It was in 2020 that we met.","Foi em 2020 que nos conhecemos."],["What I love is your honesty.","O que eu amo é sua sinceridade."],["It's you who should apologize.","É você quem deve pedir desculpas."],["What she wants is to travel the world.","O que ela quer é viajar o mundo."]],
      "c1/4":[["I do like it!","Eu gosto mesmo!"],["I did tell you.","Eu te avisei, sim."],["She does work hard!","Ela trabalha muito, sim!"],["Spoken","falado"],["informal","informal"]],
      "c1/5":[["Walking home, I saw…","Andando pra casa, eu vi…"],["Made in Italy, it…","Feito na Itália, ele…"],["Feeling tired, she went to bed.","Sentindo-se cansada, ela foi pra cama."]],
      "c2/1":[["thin","magro (neutro)"],["slim","esbelto (positivo)"],["skinny","magrelo (negativo)"],["cheap","barato (pode soar negativo)"],["inexpensive","em conta"],["affordable","acessível"]],
      "c2/2":[["determined","determinado (+)"],["stubborn","teimoso (-)"],["confident","confiante (+)"],["arrogant","arrogante (-)"],["curious","curioso (+)"],["nosy","intrometido (-)"]],
      "c2/3":[["He's on fire!","Ele está pegando fogo (literal) / Ele está arrasando (figurado)."]],
      "c2/4":[["I saw the man with the telescope.","Vi o homem com o telescópio."]],
      "c2/5":[["What a lovely day!","Que dia lindo! (dito na chuva)"],["Oh, perfect! Just what I needed.","(dito quando algo ruim acontece)"]],
      "pronuncia/1":[["cat","gato"],["car","carro"],["cake","bolo"]],
      "viagem/1":[["Here is my passport.","Aqui está meu passaporte."],["I have one suitcase.","Tenho uma mala."],["Window seat, please.","Assento na janela, por favor."],["Is the flight on time?","O voo está no horário?"],["Where is gate 12?","Onde fica o portão 12?"],["What time is boarding?","Que horas é o embarque?"],["Is this the line for boarding?","Esta é a fila do embarque?"],["My flight is delayed.","Meu voo está atrasado."],["Water, please.","Água, por favor."],["Can I change seats?","Posso trocar de assento?"],["Excuse me, that's my seat.","Com licença, esse é meu assento."],["Can I have a blanket?","Pode me dar um cobertor?"]],
      "90dias/1":[["I wake up at 7.","Acordo às 7."],["It's half past six.","São seis e meia."],["I study every day.","Estudo todos os dias."],["She works here.","Ela trabalha aqui."],["I'd like a coffee, please.","Eu gostaria de um café, por favor."],["The check, please.","A conta, por favor."],["How much is it?","Quanto custa?"],["I don't like fish.","Não gosto de peixe."]]
,
      "a1/6":[["hundred","cem/centena"],["thousand","mil"],["million","milhão"],["two hundred","duzentos"],["three thousand","três mil"],["one hundred and five","cento e cinco"],["one thousand, two hundred and fifty","mil duzentos e cinquenta"]],
      "a1/7":[["Monday","segunda"],["Tuesday","terça"],["Wednesday","quarta"],["Thursday","quinta"],["Friday","sexta"],["Saturday","sábado"],["Sunday","domingo"],["weekdays","dias úteis"],["weekend","fim de semana"],["on Monday","na segunda"],["What day is it today?","Que dia é hoje?"],["See you on Sunday!","Até domingo!"],["I work on Monday.","Trabalho na segunda."]],
      "a1/8":[["January","janeiro"],["February","fevereiro"],["March","março"],["April","abril"],["May","maio"],["June","junho"],["July","julho"],["August","agosto"],["September","setembro"],["October","outubro"],["November","novembro"],["December","dezembro"],["spring","primavera"],["summer","verão"],["autumn/fall","outono"],["winter","inverno"],["in May","em maio"],["My birthday is in May.","Meu aniversário é em maio."]],
      "a1/9":[["first","primeiro"],["second","segundo"],["third","terceiro"],["fourth","quarto"],["fifth","quinto"],["month/day","mês/dia"],["day/month","dia/mês"],["It's May the fifth.","É cinco de maio."],["What's the date today?","Qual a data de hoje?"],["on July 10th","em 10 de julho"],["twenty twenty-five","2025"]],
      "a1/10":[["three o'clock","três horas"],["quarter past","e quinze"],["half past","e meia"],["quarter to","quinze para"],["AM","manhã"],["PM","tarde-noite"],["What time is it?","Que horas são?"],["quarter past seven","sete e quinze"]],
      "a1/11":[["red","vermelho"],["blue","azul"],["yellow","amarelo"],["green","verde"],["orange","laranja"],["purple","roxo"],["black","preto"],["white","branco"],["gray","cinza"],["brown","marrom"],["pink","rosa"],["light blue","azul-claro"],["dark green","verde-escuro"],["What color is it?","De que cor é?"],["It's blue.","É azul."],["My favorite color is green.","Minha cor favorita é verde."],["I have a red car.","Eu tenho um carro vermelho."],["blue car","carro azul"],["white house","casa branca"],["black cat","gato preto"]],
      "a1/12":[["Open","aberto"],["Closed","fechado"],["Sale","liquidação"],["Exit","saída"],["Entrance","entrada"],["Push","empurre"],["Pull","puxe"],["Stop","pare"],["No smoking","proibido fumar"],["Wet floor","piso molhado"],["Where is the exit?","Onde fica a saída?"],["Is it open?","Está aberto?"],["The store is closed.","A loja está fechada."],["Push the door to enter.","Empurre a porta para entrar."]],
      "a1/13":[["I","eu"],["you","você"],["he","ele"],["she","ela"],["it","ele/ela (coisa ou animal)"],["we","nós"],["you","vocês"],["they","eles/elas"],["I am a student.","Eu sou estudante."],["She is my sister.","Ela é minha irmã."],["They are friends.","Eles são amigos."],["It is a dog.","É um cachorro."]],
      "a1/14":[["me","me, mim"],["you","te, você"],["him","o, ele"],["her","a, ela"],["it","o, a (coisa)"],["us","nos"],["them","os, as, eles"],["I love you.","Eu te amo."],["Call me.","Me liga."],["I see them.","Eu os vejo."],["with me","comigo"],["for him","para ele"],["to us","para nós"],["Can you help me?","Você pode me ajudar?"],["I know her.","Eu a conheço."],["Tell them.","Conte para eles."],["This gift is for you.","Este presente é para você."]],
      "a1/15":[["my","meu, minha"],["your","seu, sua"],["his","dele"],["her","dela"],["its","dele, dela (coisa ou animal)"],["our","nosso"],["their","deles"],["my car","meu carro"],["her bag","a bolsa dela"],["our house","nossa casa"],["What's your name?","Qual é o seu nome?"],["This is my brother.","Este é o meu irmão."],["Their house is big.","A casa deles é grande."],["Her name is Ana and his name is Leo.","O nome dela é Ana e o dele é Leo."]],
      "a1/16":[["mine","meu, minha"],["yours","seu, sua"],["his","dele"],["hers","dela"],["ours","nosso"],["theirs","deles"],["It's mine.","É meu."],["The book is hers.","O livro é dela."],["Whose is this?","De quem é isto?"],["This phone is mine.","Este celular é meu."],["Is this yours?","Isto é seu?"],["The car is theirs.","O carro é deles."],["Your bag is blue, mine is red.","Sua bolsa é azul, a minha é vermelha."]],
      "a1/17":[["I am","eu sou, estou"],["you are","você é, está"],["he/she/it is","ele/ela é, está"],["I am Brazilian.","Eu sou brasileiro."],["I am tired.","Eu estou cansado."],["I am a teacher.","Eu sou professor."],["She is happy.","Ela está feliz."],["We are at home.","Nós estamos em casa."],["I am 25 years old.","Eu tenho 25 anos."]],
      "a1/18":[["I am not","eu não sou, não estou"],["he is not","ele não é, não está"],["they are not","eles não são, não estão"],["I'm not tired.","Eu não estou cansado."],["She isn't here.","Ela não está aqui."],["We aren't late.","Nós não estamos atrasados."],["It isn't cold today.","Não está frio hoje."]],
      "a1/19":[["Are you happy?","Você está feliz?"],["Yes, I am.","Sim."],["No, I'm not.","Não."],["Where are you?","Onde você está?"],["How are you?","Como você está?"],["Are you Brazilian?","Você é brasileiro?"],["Is she your sister?","Ela é sua irmã?"],["Is it far?","É longe?"],["Are they at home?","Eles estão em casa?"],["Yes, they are.","Sim, estão."]],
      "a1/20":[["I'm fine, thanks.","Estou bem, obrigado."],["It's late.","Está tarde."],["They're my friends.","Eles são meus amigos."],["She's from Brazil and she's a nurse.","Ela é do Brasil e é enfermeira."],["its color","a cor dele"]],
      "a1/21":[["a book","um livro"],["a cat","um gato"],["an apple","uma maçã"],["an egg","um ovo"],["the sun","o sol"],["the car","o carro"],["I have a dog.","Tenho um cachorro."],["The dog is big.","O cachorro é grande."],["an hour","uma hora"]],
      "a1/22":[["cat","gato"],["dog","cachorro"],["box","caixa"],["watch","relógio"],["baby","bebê"],["city","cidade"],["man","homem"],["child","criança"],["foot","pé"],["three tomatoes","três tomates"]],
      "a1/23":[["this","este/isto"],["these","estes"],["that","aquele"],["those","aqueles"],["This is my book.","Este é meu livro."],["Those are cars.","Aqueles são carros."],["These shoes are new.","Estes sapatos são novos."]],
      "a1/24":[["There is","há/existe (um)"],["There are","há/existem"],["Is there…?","Há…?"],["Are there…?","Há…?"],["There are two chairs.","Há duas cadeiras."]],
      "a1/25":[["mother","mãe"],["father","pai"],["brother","irmão"],["sister","irmã"],["son","filho"],["daughter","filha"],["grandmother","avó"],["grandfather","avô"],["uncle","tio"],["aunt","tia"],["cousin","primo(a)"],["husband","marido"],["wife","esposa"],["I have two sisters.","Tenho duas irmãs."],["This is my mother.","Esta é minha mãe."],["parents","pais"]],
      "a1/26":[["man","homem"],["woman","mulher"],["boy","menino"],["girl","menina"],["child","criança"],["baby","bebê"],["young","jovem"],["old","velho"],["adult","adulto"],["teenager","adolescente"],["people","pessoas"],["She is a young woman.","Ela é uma mulher jovem."],["There are many people here.","Há muitas pessoas aqui."]],
      "a1/27":[["teacher","professor(a)"],["doctor","médico(a)"],["nurse","enfermeiro(a)"],["driver","motorista"],["cook","cozinheiro(a)"],["waiter","garçom"],["engineer","engenheiro(a)"],["lawyer","advogado(a)"],["police officer","policial"],["salesperson","vendedor(a)"],["I am a teacher.","Eu sou professor(a)."],["What do you do?","O que você faz?"],["She is a doctor.","Ela é médica."]],
      "a1/28":[["Brazil","Brasil"],["the USA","EUA"],["the UK","Reino Unido"],["Canada","Canadá"],["France","França"],["Japan","Japão"],["I'm from Brazil.","Sou do Brasil."],["Where are you from?","De onde você é?"],["She lives in Japan.","Ela mora no Japão."]],
      "a1/29":[["Brazilian","brasileiro"],["Canadian","canadense"],["Italian","italiano"],["British","britânico"],["Spanish","espanhol"],["Japanese","japonês"],["Chinese","chinês"],["I'm Brazilian.","Sou brasileiro."],["He is American.","Ele é americano."]],
      "a1/30":[["living room","sala"],["bedroom","quarto"],["kitchen","cozinha"],["bathroom","banheiro"],["dining room","sala de jantar"],["garage","garagem"],["garden","jardim"],["in the kitchen","na cozinha"],["The TV is in the living room.","A TV está na sala."],["I sleep in the bedroom.","Durmo no quarto."]]
,
      "a1/31":[["table","mesa"],["chair","cadeira"],["bed","cama"],["sofa","sofá"],["fridge","geladeira"],["stove","fogão"],["TV","televisão"],["lamp","luminária"],["plate","prato"],["cup","xícara"],["fork","garfo"],["knife","faca"],["spoon","colher"],["There is a lamp on the table.","Há uma luminária na mesa."],["I need a spoon.","Preciso de uma colher."]],
      "a1/32":[["phone","celular"],["keys","chaves"],["wallet","carteira"],["bag","bolsa"],["glasses","óculos"],["toothbrush","escova de dentes"],["comb","pente"],["Where are my keys?","Onde estão minhas chaves?"],["I have my phone.","Tenho meu celular."],["this","este"],["these","estes"]],
      "a1/33":[["rice","arroz"],["beans","feijão"],["bread","pão"],["meat","carne"],["chicken","frango"],["fish","peixe"],["egg","ovo"],["breakfast","café da manhã"],["lunch","almoço"],["dinner","jantar"],["an apple","uma maçã"],["I like bread.","Gosto de pão."],["I have rice for lunch.","Como arroz no almoço."]],
      "a1/34":[["water","água"],["coffee","café"],["tea","chá"],["milk","leite"],["juice","suco"],["cold","gelado"],["hot","quente"],["I'd like a coffee.","Eu queria um café."],["She drinks tea.","Ela bebe chá."],["a glass of water","um copo de água"]],
      "a1/35":[["apple","maçã"],["banana","banana"],["orange","laranja"],["grape","uva"],["strawberry","morango"],["lemon","limão"],["pineapple","abacaxi"],["watermelon","melancia"],["I eat an apple every day.","Como uma maçã todo dia."],["Bananas are yellow.","Bananas são amarelas."]],
      "a1/36":[["dog","cachorro"],["cat","gato"],["bird","pássaro"],["fish","peixe"],["cow","vaca"],["horse","cavalo"],["pig","porco"],["chicken","galinha"],["lion","leão"],["elephant","elefante"],["monkey","macaco"],["I have a dog.","Tenho um cachorro."],["The cat is sleeping.","O gato está dormindo."]],
      "a1/37":[["head","cabeça"],["eyes","olhos"],["nose","nariz"],["mouth","boca"],["ears","orelhas"],["arm","braço"],["hand","mão"],["leg","perna"],["foot","pé"],["feet","pés"],["tooth","dente"],["teeth","dentes"],["My head hurts.","Minha cabeça dói."],["I have two hands.","Tenho duas mãos."]],
      "a1/38":[["shirt","camisa"],["pants","calça"],["dress","vestido"],["shoes","sapatos"],["jacket","jaqueta"],["hat","chapéu"],["socks","meias"],["belt","cinto"],["wear","vestir, usar"],["wear a jacket","usar uma jaqueta"],["What are you wearing?","O que você está usando?"],["I'm wearing a blue shirt.","Estou usando uma camisa azul."],["She has new shoes.","Ela tem sapatos novos."]],
      "a1/39":[["sunny","ensolarado"],["rainy","chuvoso"],["cloudy","nublado"],["windy","ventando"],["snowy","nevando"],["hot","quente"],["cold","frio"],["warm","ameno"],["It's sunny.","Está ensolarado."],["What's the weather like?","Como está o tempo?"],["It's cold today.","Está frio hoje."]],
      "a1/40":[["happy","feliz"],["sad","triste"],["angry","bravo"],["tired","cansado"],["scared","com medo"],["excited","animado"],["bored","entediado"],["nervous","nervoso"],["How do you feel?","Como você se sente?"],["I am happy.","Estou feliz."],["She is tired.","Ela está cansada."],["Are you nervous?","Você está nervoso?"]],
      "a1/41":[["Open your book.","Abra seu livro."],["Close your book.","Feche seu livro."],["Read the text.","Leia o texto."],["Write your name.","Escreva seu nome."],["Listen, please.","Escute, por favor."],["Repeat, please.","Repita, por favor."]],
      "a1/42":[["I don't understand.","Não entendo."],["Can you help me, please?","Você pode me ajudar, por favor?"],["Speak slowly, please.","Fale devagar, por favor."],["What does \"pen\" mean?","O que \"pen\" significa?"],["How do you spell it?","Como se soletra?"],["I have a question.","Tenho uma pergunta."]],
      "a1/43":[["Hi!","Oi!"],["Hello!","Olá!"],["Hey!","Ei!"],["Good morning.","Bom dia."],["Good afternoon.","Boa tarde."],["Good evening.","Boa noite (ao chegar)."],["Good night.","Boa noite (ao despedir-se)."],["How are you?","Como vai?"],["I'm fine, thanks.","Estou bem, obrigado(a)."],["And you?","E você?"],["Nice to meet you!","Prazer em te conhecer!"],["See you later!","Até mais tarde!"],["Have a nice day!","Tenha um bom dia!"]],
      "a1/44":[["Hi, Leo!","Oi, Leo!"],["I'm in Natal.","Estou em Natal."],["The city is nice.","A cidade é agradável."],["I'm very happy here.","Estou muito feliz aqui."],["See you soon!","Até breve!"],["Love, Clara","Com carinho, Clara"]],
      "a1/45":[["Eva's book","o livro da Eva"],["Leo's bag","a mochila do Leo"],["my sister's phone","o celular da minha irmã"],["my brother's bike","a bicicleta do meu irmão"],["This is Eva's book.","Este é o livro da Eva."],["That is Leo's bag.","Aquela é a mochila do Leo."],["Mia's cat is small.","O gato da Mia é pequeno."]],
      "a1/46":[["new","novo(a)"],["small","pequeno(a)"],["a blue bag","uma mochila azul"],["a small house","uma casa pequena"],["The bag is blue.","A mochila é azul."],["The house is small.","A casa é pequena."],["a new car","um carro novo"],["a new bag","uma mochila nova"],["one new book","um livro novo"],["two new books","dois livros novos"],["two blue books","dois livros azuis"]],
      "a1/47":[["I am here.","Estou aqui."],["My name is Ana.","Meu nome é Ana."],["Brazil","Brasil"],["English","inglês"],["Monday","segunda-feira"],["January","janeiro"],["This is my book.","Este é meu livro."],["Leo and I are friends.","Leo e eu somos amigos."],["I am Ana.","Eu sou Ana."]],
      "a1/48":[["What's your phone number?","Qual é o seu número de telefone?"],["My phone number is 555-0102.","Meu número de telefone é 555-0102."],["five five five","cinco cinco cinco"],["zero one zero two","zero um zero dois"],["zero","zero"],["one two","um dois"],["Is that 555-0102?","É 555-0102?"],["Yes, that's right.","Sim, está certo."]],
      "a1/49":[["What's your email address?","Qual é o seu endereço de e-mail?"],["My email is ana@example.com.","Meu e-mail é ana@example.com."],["at","arroba"],["dot","ponto"],["dot com","ponto com"],["dot org","ponto org"],["ana at example dot com","ana@example.com"],["leo at example dot org","leo@example.org"]],
      "a1/50":[["pen","caneta"],["a blue pen","uma caneta azul"],["pencil","lápis"],["a green pencil","um lápis verde"],["ruler","régua"],["a ruler","uma régua"],["eraser","borracha (EUA)"],["rubber","borracha (Reino Unido)"],["an eraser","uma borracha"],["paper","papel"],["white paper","papel branco"],["crayon","giz de cera"],["an orange crayon","um giz de cera laranja"]],
      "a1/51":[["carrot","cenoura"],["a carrot","uma cenoura"],["potato","batata"],["two potatoes","duas batatas"],["tomato","tomate"],["three tomatoes","três tomates"],["onion","cebola"],["an onion","uma cebola"],["pea","ervilha"],["green peas","ervilhas verdes"],["vegetables","vegetais"],["These are vegetables.","Estes são vegetais."]],
      "a1/52":[["tree","árvore"],["a tree","uma árvore"],["flower","flor"],["a red flower","uma flor vermelha"],["leaf","folha"],["leaves","folhas"],["grass","grama"],["green grass","grama verde"],["plant","planta"],["a plant","uma planta"],["ground","chão, solo"],["the ground","o chão"]],
      "a1/53":[["long hair","cabelo comprido"],["Her hair is long.","O cabelo dela é comprido."],["short hair","cabelo curto"],["His hair is short.","O cabelo dele é curto."],["straight hair","cabelo liso"],["Her hair is straight.","O cabelo dela é liso."],["curly hair","cabelo cacheado"],["His hair is curly.","O cabelo dele é cacheado."],["brown hair","cabelo castanho"],["Her hair is brown.","O cabelo dela é castanho."],["black hair","cabelo preto"],["His hair is black.","O cabelo dele é preto."]],
      "a1/54":[["clean","limpo(a)"],["dirty","sujo(a)"],["easy","fácil"],["difficult","difícil"],["strong","forte"],["weak","fraco(a)"],["loud","barulhento(a)"],["quiet","silencioso(a)"],["right","correto(a)"],["wrong","errado(a)"],["safe","seguro(a)"],["dangerous","perigoso(a)"],["a clean shirt","uma camisa limpa"],["a dirty shirt","uma camisa suja"]],
      "a1/55":[["Sorry!","Desculpe!"],["I'm sorry.","Desculpe."],["That's okay.","Tudo bem."],["It's all right.","Está tudo bem."],["No problem.","Sem problema."]],
      "a1/56":[["birthday","aniversário"],["my birthday","meu aniversário"],["cake","bolo"],["a cake","um bolo"],["present","presente"],["a present","um presente"],["balloon","balão"],["two balloons","dois balões"],["party","festa"],["a party","uma festa"],["Happy birthday!","Feliz aniversário!"]],
      "a1/57":[["beach","praia"],["a beach","uma praia"],["sea","mar"],["the sea","o mar"],["sand","areia"],["the sand","a areia"],["shell","concha"],["two shells","duas conchas"],["wave","onda"],["a wave","uma onda"],["island","ilha"],["an island","uma ilha"]],
      "a1/58":[["toy","brinquedo"],["a toy","um brinquedo"],["doll","boneca"],["a doll","uma boneca"],["robot","robô"],["a robot","um robô"],["kite","pipa"],["a kite","uma pipa"],["teddy bear","ursinho de pelúcia"],["a teddy bear","um ursinho de pelúcia"],["board game","jogo de tabuleiro"],["a board game","um jogo de tabuleiro"]],
      "a1/59":[["river","rio"],["a river","um rio"],["lake","lago"],["a lake","um lago"],["mountain","montanha"],["a mountain","uma montanha"],["forest","floresta"],["a forest","uma floresta"],["field","campo"],["a field","um campo"],["waterfall","cachoeira"],["a waterfall","uma cachoeira"]],
      "a1/60":[["picnic","piquenique"],["a picnic","um piquenique"],["sandwich","sanduíche"],["a sandwich","um sanduíche"],["cheese","queijo"],["the cheese","o queijo"],["salad","salada"],["a salad","uma salada"],["bottle","garrafa"],["a bottle","uma garrafa"],["bowl","tigela"],["a bowl","uma tigela"]],
      "a1/61":[["Wow!","Uau!"],["Great!","Ótimo!"],["Fantastic!","Fantástico!"],["Well done!","Muito bem!"],["Oh no!","Ah não!"],["Oh dear!","Poxa!"]],
      "a1/62":[["read","ler"],["read a book","ler um livro"],["write","escrever"],["write a word","escrever uma palavra"],["draw","desenhar"],["draw a cat","desenhar um gato"],["paint","pintar"],["paint a picture","pintar um quadro"],["sing","cantar"],["sing a song","cantar uma canção"],["dance","dançar"],["dance with a friend","dançar com um amigo"]],
      "a1/63":[["computer","computador"],["a computer","um computador"],["laptop","notebook"],["a laptop","um notebook"],["tablet","tablet"],["a tablet","um tablet"],["camera","câmera"],["a camera","uma câmera"],["keyboard","teclado"],["a keyboard","um teclado"],["mouse","mouse de computador"],["a mouse","um mouse"]],
      "a1/64":[["chocolate","chocolate"],["This is chocolate.","Isto é chocolate."],["ice cream","sorvete"],["chocolate ice cream","sorvete de chocolate"],["candy","balas (EUA)"],["sweets","balas (Reino Unido)"],["pie","torta"],["apple pie","torta de maçã"],["pancake","panqueca"],["pancakes","panquecas"],["sweet","doce"],["The pie is sweet.","A torta é doce."]],
      "a1/65":[["school","escola"],["my school","minha escola"],["classroom","sala de aula"],["This is our classroom.","Esta é nossa sala de aula."],["class","turma"],["my class","minha turma"],["classmate","colega de turma"],["my classmate","meu colega de turma"],["lesson","aula"],["an English lesson","uma aula de inglês"],["homework","lição de casa"],["my homework","minha lição de casa"]],
      "a1/66":[["book","livro"],["my book","meu livro"],["page","página"],["page 10","página 10"],["picture","imagem"],["a picture of a cat","uma imagem de um gato"],["word","palavra"],["a word","uma palavra"],["sentence","frase"],["The cat is black.","O gato é preto."],["story","história"],["a story about a dog","uma história sobre um cachorro"]],
      "a1/67":[["sky","céu"],["The sky is blue.","O céu é azul."],["sun","sol"],["the sun","o sol"],["moon","lua"],["the moon","a lua"],["star","estrela"],["stars","estrelas"],["cloud","nuvem"],["a cloud","uma nuvem"],["rainbow","arco-íris"],["a rainbow","um arco-íris"]],
      "a1/68":[["and","e"],["Ana and Leo","Ana e Leo"],["but","mas"],["I'm tired, but I'm happy.","Estou cansado, mas estou feliz."],["or","ou"],["tea or coffee","chá ou café"],["with","com"],["with a friend","com um amigo"],["for","para"],["a present for Ana","um presente para Ana"],["about","sobre"],["a book about cats","um livro sobre gatos"]],
      "a1/69":[["walk","caminhar"],["walk home","caminhar para casa"],["run","correr"],["run to school","correr para a escola"],["jump","pular"],["jump and smile","pular e sorrir"],["swim","nadar"],["swim in the sea","nadar no mar"],["climb","subir, escalar"],["climb a tree","subir em uma árvore"],["fly","voar"],["fly in the sky","voar no céu"]],
      "a1/70":[["slowly","devagar"],["walk slowly","caminhar devagar"],["quickly","rapidamente"],["run quickly","correr rapidamente"],["quietly","em silêncio"],["read quietly","ler em silêncio"],["loudly","em voz alta"],["sing loudly","cantar em voz alta"],["carefully","com cuidado"],["carry the box carefully","carregar a caixa com cuidado"],["well","bem"],["draw well","desenhar bem"]],
      "a1/71":[["funny","engraçado"],["He is funny.","Ele é engraçado."],["clever","inteligente"],["She is clever.","Ela é inteligente."],["brave","corajoso"],["He is brave.","Ele é corajoso."],["famous","famoso"],["She is famous.","Ela é famosa."],["busy","ocupado"],["I'm busy.","Estou ocupado."],["boring","chato"],["The movie is boring.","O filme é chato."]],
      "a1/72":[["watch","relógio"],["a blue watch","um relógio azul"],["watch","assistir"],["watch TV","assistir à TV"],["fly","mosca"],["a fly","uma mosca"],["fly","voar"],["fly home","voar para casa"],["wave","onda"],["a big wave","uma onda grande"],["wave","acenar"],["wave to a friend","acenar para um amigo"]],
      "a1/73":[["what","o que, qual"],["What is this?","O que é isto?"],["who","quem"],["Who is she?","Quem é ela?"],["where","onde"],["Where is my bag?","Onde está minha bolsa?"],["when","quando"],["When is your birthday?","Quando é seu aniversário?"],["why","por quê"],["Why are you happy?","Por que você está feliz?"],["how","como"],["How is your day?","Como está seu dia?"]]
,
      "a2/6":[["do not","não (auxiliar)"],["don't","não (auxiliar)"],["I don't care.","Eu não ligo."],["does not","não (auxiliar)"],["doesn't","não (auxiliar)"],["She doesn't care.","Ela não liga."],["doesn't go","não vai"],["don't want","não querem"],["I don't understand.","Eu não entendo."],["He doesn't work on Sundays.","Ele não trabalha aos domingos."],["Don't worry.","Não se preocupe."],["We don't have class today.","Nós não temos aula hoje."],["Don't touch!","Não toque!"]],
      "a2/7":[["work","trabalhar"],["works","trabalha"],["play","jogar"],["plays","joga"],["read","ler"],["reads","lê"],["goes","vai"],["watches","assiste"],["fixes","conserta"],["washes","lava"],["studies","estuda"],["flies","voa"],["She studies English.","Ela estuda inglês."],["He watches the news.","Ele assiste ao jornal."],["My cat sleeps a lot.","Meu gato dorme muito."],["She has two brothers.","Ela tem dois irmãos."]],
      "a2/8":[["always","sempre"],["usually","geralmente"],["often","frequentemente"],["sometimes","às vezes"],["rarely","raramente"],["never","nunca"],["I always drink coffee.","Eu sempre bebo café."],["She is never late.","Ela nunca se atrasa."],["How often do you…?","Com que frequência você…?"],["I usually wake up at 7.","Eu geralmente acordo às 7."],["He is always happy.","Ele está sempre feliz."],["We sometimes eat out.","Nós às vezes comemos fora."],["I never drink soda.","Eu nunca bebo refrigerante."]],
      "a2/9":[["wake up","acordar"],["get up","levantar"],["take a shower","tomar banho"],["brush my teeth","escovar os dentes"],["get dressed","me vestir"],["have breakfast","tomar café da manhã"],["leave home","sair de casa"],["I wake up at 6:30.","Eu acordo às 6h30."],["I take a shower every morning.","Eu tomo banho toda manhã."],["I have breakfast at home.","Eu tomo café em casa."],["First I get up, then I brush my teeth.","Primeiro eu levanto, depois escovo os dentes."]],
      "a2/10":[["go to work","ir ao trabalho"],["start work","começar a trabalhar"],["have a meeting","ter uma reunião"],["go to school","ir à escola"],["take notes","fazer anotações"],["do homework","fazer a lição de casa"],["have lunch","almoçar"],["take a break","fazer uma pausa"],["I start work at 9.","Eu começo a trabalhar às 9."],["I have lunch at noon.","Eu almoço ao meio-dia."],["She does her homework at night.","Ela faz a lição à noite."],["I work from home on Fridays.","Eu trabalho de casa às sextas."]],
      "a2/11":[["get home","chegar em casa"],["cook dinner","fazer o jantar"],["have dinner","jantar"],["watch TV","ver TV"],["read a book","ler um livro"],["relax","relaxar"],["go to bed","ir para a cama"],["go to sleep","dormir"],["set the alarm","pôr o despertador"],["I get home at 7.","Eu chego em casa às 7."],["We have dinner together.","Nós jantamos juntos."],["I go to bed at 11.","Eu vou para a cama às 11."],["Before bed, I read for twenty minutes.","Antes de dormir, eu leio por vinte minutos."]],
      "a2/12":[["go to the gym","ir à academia"],["go shopping","fazer compras"],["do the laundry","lavar a roupa"],["visit my family","visitar minha família"],["go to the movies","ir ao cinema"],["sleep in","dormir até tarde"],["once a week","uma vez por semana"],["twice a week","duas vezes por semana"],["every day","todo dia"],["three times a week","três vezes por semana"],["I go to the gym twice a week.","Eu vou à academia duas vezes por semana."],["We visit my grandma on Sundays.","Visitamos minha avó aos domingos."],["I sleep in on Saturdays.","Eu durmo até tarde aos sábados."],["I do the laundry once a week.","Eu lavo a roupa uma vez por semana."]],
      "a2/13":[["I have a car.","Eu tenho um carro."],["She has a dog.","Ela tem um cachorro."],["I don't have…","Eu não tenho…"],["She doesn't have…","Ela não tem…"],["Do you have…?","Você tem…?"],["Does he have…?","Ele tem…?"],["I have two sisters.","Eu tenho duas irmãs."],["He has a cold.","Ele está resfriado."],["Do you have time?","Você tem tempo?"],["We have English class on Mondays.","Temos aula de inglês às segundas."]],
      "a2/14":[["like","gostar"],["love","amar, gostar muito"],["hate","odiar"],["I like pizza.","Eu gosto de pizza."],["I love music.","Eu amo música."],["I hate broccoli.","Eu odeio brócolis."],["I like reading.","Eu gosto de ler."],["She loves dancing.","Ela ama dançar."],["They hate waiting.","Eles odeiam esperar."],["I don't like horror movies.","Eu não gosto de filmes de terror."],["I like swimming.","Eu gosto de nadar."]],
      "a2/15":[["want","querer"],["need","precisar"],["I want a new phone.","Eu quero um celular novo."],["I need water.","Eu preciso de água."],["I want to travel.","Eu quero viajar."],["I need to study.","Eu preciso estudar."],["What do you want?","O que você quer?"],["I need help.","Eu preciso de ajuda."],["She wants to sleep.","Ela quer dormir."],["I need to go now.","Eu preciso ir agora."]],
      "a2/16":[["can","saber, poder"],["can't","não saber, não poder"],["I can swim.","Eu sei nadar."],["I can't drive.","Eu não sei dirigir."],["Can you…?","Você sabe, pode…?"],["Yes, I can.","Sim, eu posso."],["No, I can't.","Não, eu não posso."],["She can speak English.","Ela sabe falar inglês."],["I can't hear you.","Não consigo te ouvir."],["Can you help me?","Você pode me ajudar?"],["I can play the guitar, but I can't sing.","Eu sei tocar violão, mas não sei cantar."]],
      "a2/17":[["swim","nadar"],["ride a bike","andar de bicicleta"],["play soccer","jogar futebol"],["sing","cantar"],["dance","dançar"],["draw","desenhar"],["play the piano","tocar piano"],["cook","cozinhar"],["drive","dirigir"],["speak English","falar inglês"],["I can ride a bike.","Eu sei andar de bicicleta."],["Can you cook?","Você sabe cozinhar?"],["He can draw very well.","Ele desenha muito bem."],["My son can swim, but he can't dive.","Meu filho sabe nadar, mas não sabe mergulhar."]],
      "a2/18":[["Can you help me?","Você pode me ajudar?"],["Can you repeat, please?","Pode repetir, por favor?"],["Can I have a coffee?","Pode me ver um café?"],["Can I have the bill?","Pode trazer a conta?"],["Could you…?","Você poderia…?"],["Could you open the door?","Você poderia abrir a porta?"],["Can I sit here?","Posso sentar aqui?"],["Can you speak slowly?","Pode falar devagar?"],["Could you help me, please?","Você poderia me ajudar, por favor?"],["Excuse me, can you tell me the time?","Com licença, pode me dizer as horas?"]],
      "a2/19":[["Open the door.","Abra a porta."],["Sit down.","Sente-se."],["Don't run.","Não corra."],["Don't touch.","Não toque."],["Turn left.","Vire à esquerda."],["Go straight.","Siga em frente."],["Listen to me.","Me escute."],["Please, come in.","Entre, por favor."],["Don't worry.","Não se preocupe."],["Turn right and walk two blocks.","Vire à direita e ande dois quarteirões."]],
      "a2/20":[["Let's go!","Vamos!"],["Let's eat.","Vamos comer."],["Let's not wait.","Não vamos esperar."],["Sure!","Claro!"],["Good idea!","Boa ideia!"],["Maybe later.","Talvez mais tarde."],["Let's watch a movie.","Vamos ver um filme."],["Let's start.","Vamos começar."],["Let's take a break.","Vamos fazer uma pausa."],["It's hot. Let's go to the beach!","Está calor. Vamos à praia!"],["Let's dance.","Vamos dançar."],["Let's not go out.","Não vamos sair."]],
      "a2/21":[["some","algum, um pouco"],["any","algum, nenhum"],["I have some money.","Tenho algum dinheiro."],["Is there any milk?","Tem leite?"],["There aren't any eggs.","Não tem ovos."],["Some coffee?","Um café?"],["I don't have any time.","Não tenho tempo."]],
      "a2/22":[["much water","muita água"],["many books","muitos livros"],["How much sugar?","Quanto açúcar?"],["How many people?","Quantas pessoas?"],["I don't have much time.","Não tenho muito tempo."],["many friends","muitos amigos"],["much money","muito dinheiro"]],
      "a2/23":[["a lot of","muito, muitos"],["lots of","muito, muitos (informal)"],["a lot of money","muito dinheiro"],["a lot of friends","muitos amigos"],["She has a lot of books.","Ela tem muitos livros."],["There's a lot of noise.","Tem muito barulho."],["a lot of cars","muitos carros"],["a lot of water","muita água"]],
      "a2/24":[["How much is it?","Quanto custa?"],["How many brothers do you have?","Quantos irmãos você tem?"],["How much water do you drink?","Quanta água você bebe?"],["How many apples?","Quantas maçãs?"],["How much money?","Quanto dinheiro?"]],
      "a2/25":[["apples","maçãs"],["water","água"],["rice","arroz"],["money","dinheiro"],["a glass of water","um copo de água"],["I have two apples and some rice.","Tenho duas maçãs e um pouco de arroz."],["information","informação"],["advice","conselho"],["book","livro"]],
      "a2/26":[["in","dentro"],["on","sobre"],["under","embaixo"],["next to","ao lado"],["between","entre"],["behind","atrás"],["in front of","na frente de"],["The cat is under the table.","O gato está embaixo da mesa."],["The book is on the shelf.","O livro está na estante."],["in the box","dentro da caixa"],["on the table","sobre a mesa"]],
      "a2/27":[["at 7","às 7"],["on Monday","na segunda"],["in May","em maio"],["I work at 8 on Mondays.","Trabalho às 8 nas segundas."],["My birthday is in July.","Meu aniversário é em julho."],["at night","à noite"],["at 9 am","às 9 da manhã"],["on Friday","na sexta"],["in 2025","em 2025"]],
      "a2/28":[["I live in Rio.","Moro no Rio."],["on Main Street","na rua Main"],["at number 10","no número 10"],["at home","em casa"],["at work","no trabalho"],["in Brazil","no Brasil"],["on Monday","na segunda"],["at noon","ao meio-dia"]],
      "a2/29":[["was","era, estava"],["were","éramos, estavam"],["wasn't","não era, não estava"],["weren't","não eram, não estavam"],["I was tired.","Eu estava cansado."],["They were at home.","Eles estavam em casa."],["She was happy.","Ela estava feliz."],["We were late.","Estávamos atrasados."]],
      "a2/30":[["Was he…?","Ele era, estava…?"],["Were you…?","Você era, estava…?"],["Yes, I was.","Sim, eu estava."],["No, they weren't.","Não, eles não estavam."],["Were you at school?","Você estava na escola?"],["It was cold yesterday.","Estava frio ontem."],["Were you sick?","Você estava doente?"]],
      "a2/31":[["worked","trabalhou"],["played","jogou"],["liked","gostou"],["studied","estudou"],["stopped","parou"],["I worked yesterday.","Trabalhei ontem."],["She played tennis.","Ela jogou tênis."]],
      "a2/32":[["went","foi"],["had","teve"],["did","fez"],["saw","viu"],["got","pegou"],["made","fez"],["ate","comeu"],["said","disse"],["came","veio"],["I went home.","Fui pra casa."],["He had lunch.","Ele almoçou."]],
      "a2/33":[["Did you go?","Você foi?"],["I didn't see him.","Não o vi."],["She didn't call.","Ela não ligou."],["Yes, I did.","Sim."],["He worked.","Ele trabalhou."],["He didn't work.","Ele não trabalhou."]],
      "a2/34":[["Where did you go?","Onde você foi?"],["Was it good?","Foi bom?"],["What did you eat?","O que você comeu?"],["When did they arrive?","Quando eles chegaram?"],["You saw the movie.","Você viu o filme."],["Did you see the movie?","Você viu o filme?"]],
      "a2/35":[["I'm going to travel.","Vou viajar."],["Are you going to study?","Você vai estudar?"],["She's going to call.","Ela vai ligar."]],
      "a2/36":[["tomorrow","amanhã"],["next week","semana que vem"],["soon","em breve"],["Next year I'm going to move.","Ano que vem vou me mudar."],["We're going to buy a car.","Vamos comprar um carro."]],
      "a2/37":[["I'll help you.","Eu te ajudo."],["I'll have a coffee.","Vou querer um café."],["I'll","I will (contração)"],["won't","will not (contração)"],["The phone is ringing.","O telefone está tocando."],["I'll answer it.","Eu vou atender."]],
      "a2/38":[["bank","banco"],["hospital","hospital"],["school","escola"],["park","parque"],["market","mercado"],["cinema","cinema"],["restaurant","restaurante"],["mall","shopping"],["There's a bank near here.","Tem um banco perto daqui."],["I'm going to the park.","Vou ao parque."]],
      "a2/39":[["turn left","vire à esquerda"],["turn right","vire à direita"],["go straight","siga reto"],["on the corner","na esquina"],["next to","ao lado"],["How do I get to…?","Como chego a…?"],["Turn left at the bank.","Vire à esquerda no banco."]],
      "a2/40":[["bus","ônibus"],["car","carro"],["train","trem"],["plane","avião"],["bike","bicicleta"],["taxi","táxi"],["by bus","de ônibus"],["on foot","a pé"],["by car","de carro"],["I go to work by train.","Vou trabalhar de trem."],["She travels by plane.","Ela viaja de avião."]],
      "a2/41":[["buy","comprar"],["pay","pagar"],["try on","experimentar"],["look for","procurar"],["size","tamanho"],["color","cor"],["cash","dinheiro"],["card","cartão"],["How much is this?","Quanto custa isto?"],["Can I try it on?","Posso experimentar?"],["I'm looking for a shirt.","Procuro uma camisa."],["I'll take it.","Vou levar."],["Good morning! Can I help you?","Bom dia! Posso ajudar?"],["What size are you?","Qual é o seu tamanho?"],["The fitting room is over there.","O provador fica ali."],["It's $25.","São 25 dólares."],["Cash or card?","Dinheiro ou cartão?"],["Card, please.","Cartão, por favor."],["Here you are. Thank you!","Aqui está. Obrigado!"]],
      "a2/42":[["dollar","dólar"],["real","real"],["euro","euro"],["How much is it?","Quanto custa?"],["How much does it cost?","Quanto custa?"],["It's ten dollars.","São dez dólares."],["cash","dinheiro"],["credit card","cartão de crédito"],["change","troco"]],
      "a2/43":[["I'd like a salad.","Eu queria uma salada."],["Can I have the menu?","Pode me trazer o cardápio?"],["starter","entrada"],["main course","prato principal"],["dessert","sobremesa"],["drink","bebida"],["The bill, please.","A conta, por favor."],["Can I pay by card?","Posso pagar no cartão?"],["tip","gorjeta"],["A table for two, please.","Uma mesa para dois, por favor."],["What do you recommend?","O que você recomenda?"],["It's delicious!","Está delicioso!"],["Are you ready to order?","Está pronto para pedir?"],["Yes, I'd like the chicken, please.","Sim, eu queria o frango, por favor."],["the check","a conta (EUA)"]],
      "a2/44":[["check in","registrar-se"],["check out","deixar o quarto"],["book a room","reservar um quarto"],["reservation","reserva"],["key","chave"],["single room","quarto de solteiro"],["double room","quarto de casal"],["I have a reservation.","Tenho uma reserva."],["Is breakfast included?","O café está incluso?"],["What time is check-in?","Que horas é o check-in?"],["What time is check-out?","Que horas é o check-out?"],["Do you have free Wi-Fi?","Vocês têm Wi-Fi gratuito?"],["Where is the elevator?","Onde fica o elevador?"],["Welcome! May I have your name, please?","Bem-vindo! Qual é seu nome, por favor?"],["Sure. It's Ana Silva.","Claro. É Ana Silva."],["Thank you, Ms. Silva. Here is your key.","Obrigada, senhora Silva. Aqui está sua chave."]],
      "a2/45":[["flight","voo"],["gate","portão"],["boarding pass","cartão de embarque"],["luggage","bagagem"],["check in","fazer check-in"],["board","embarcar"],["land","pousar"],["Where is gate 5?","Onde é o portão 5?"],["Is the flight on time?","O voo está no horário?"],["Where is my seat?","Onde é o meu assento?"],["Can I have a window seat?","Posso ter um assento na janela?"],["What time do we board?","A que horas vamos embarcar?"]]
,
      "a2/46":[["headache","dor de cabeça"],["fever","febre"],["cough","tosse"],["sore throat","dor de garganta"],["doctor","médico"],["appointment","consulta"],["I have a headache.","Estou com dor de cabeça."],["I don't feel well.","Não me sinto bem."]],
      "a2/47":[["medicine","remédio"],["pill","comprimido"],["prescription","receita"],["painkiller","analgésico"],["twice a day","duas vezes ao dia"],["after meals","após as refeições"],["Do you have something for a headache?","Tem algo para dor de cabeça?"],["Yes, of course. This painkiller can help you.","Sim, claro. Este analgésico pode ajudar você."],["How should I take it?","Como devo tomar?"],["Take one pill twice a day, after meals.","Tome um comprimido duas vezes ao dia, após as refeições."],["Thank you!","Obrigado!"],["You're welcome!","De nada!"],["Do you have this medicine?","Você tem este remédio?"],["What is it for?","Para que serve?"],["Are there any side effects?","Há efeitos colaterais?"],["Can I take it with other medicines?","Posso tomar com outros remédios?"]],
      "a2/48":[["reading","ler"],["cooking","cozinhar"],["gaming","jogar videogame"],["painting","pintar"],["traveling","viajar"],["I like reading.","Gosto de ler."],["What do you do in your free time?","O que você faz no tempo livre?"],["My hobby is cooking.","Meu hobby é cozinhar."],["I like playing soccer and listening to music.","Eu gosto de jogar futebol e de ouvir música."],["My hobby is reading.","Meu hobby é ler."]],
      "a2/49":[["soccer","futebol"],["basketball","basquete"],["tennis","tênis"],["swimming","natação"],["running","corrida"],["play soccer","jogar futebol"],["go swimming","nadar"],["do yoga","fazer ioga"],["I play soccer on weekends.","Jogo futebol nos fins de semana."],["She goes running.","Ela corre."],["Do you play soccer?","Você joga futebol?"],["Does he go swimming?","Ele nada?"],["Do they do yoga?","Eles fazem ioga?"],["play football","jogar futebol (Reino Unido)"]],
      "a2/50":[["pop","música pop"],["rock","rock"],["comedy","comédia"],["action","ação"],["horror","terror"],["listen to","ouvir"],["watch","assistir"],["I listen to rock.","Ouço rock."],["I like action movies.","Gosto de filmes de ação."],["I like pop music.","Gosto de música pop."],["I watch horror movies on weekends.","Assisto a filmes de terror nos fins de semana."],["What's your favorite band?","Qual sua banda favorita?"],["listen to music","ouvir música"]],
      "a2/51":[["Do you want to…?","Você quer…?"],["Would you like to…?","Você gostaria de…?"],["Let's…","Vamos…"],["Do you want to go out tonight?","Quer sair hoje à noite?"],["Would you like to have dinner?","Gostaria de jantar?"]],
      "a2/52":[["Sure!","Claro!"],["I'd love to.","Adoraria."],["Sounds great!","Parece ótimo!"],["Sorry, I can't.","Desculpe, não posso."],["Maybe another time.","Talvez outra hora."],["I have a lot of work.","Tenho muito trabalho."],["I'd love to, but I'm busy.","Adoraria, mas estou ocupado."],["Would you like to come to my birthday party on Saturday?","Você gostaria de vir à minha festa de aniversário no sábado?"],["Sure! I'd love to!","Claro! Adoraria!"],["Sorry, I can't. Maybe another time.","Desculpe, não posso. Talvez outra hora."]],
      "a2/53":[["Excuse me…","Com licença…"],["Could you tell me…?","Você poderia me dizer…?"],["Where is…?","Onde fica…?"],["What time…?","Que horas…?"],["Thank you!","Obrigado(a)!"],["Excuse me, where is the station?","Com licença, onde é a estação?"],["Excuse me, where is the library?","Com licença, onde fica a biblioteca?"],["It's next to the park.","É ao lado do parque."]],
      "a2/54":[["Hi!","Oi!"],["Hello!","Olá!"],["small talk","conversa informal"],["weather","clima"],["weekend","fim de semana"],["How was your weekend?","Como foi seu fim de semana?"],["It was great!","Foi ótimo!"]],
      "a2/55":[["Simple Present","presente simples"],["do/does","auxiliares do presente"],["Simple Past","passado simples"],["did","auxiliar do passado"],["going to","futuro planejado"],["will","auxiliar de futuro"],["some","algum, um pouco"],["any","algum, nenhum"],["much","muito"],["many","muitos"],["a lot of","muito, muitos"]],
      "a2/56":[["borrow","pegar emprestado"],["lend","emprestar"],["Can I borrow your camera?","Posso pegar sua câmera emprestada?"],["Can you lend me your camera?","Você pode me emprestar sua câmera?"],["I borrowed a bike from Ana.","Peguei uma bicicleta emprestada da Ana."],["Leo lent his bike to me.","Leo me emprestou a bicicleta dele."],["borrowed","pegou emprestado"],["lent","emprestou"],["She lent me a book yesterday.","Ela me emprestou um livro ontem."]],
      "a2/57":[["bring","trazer"],["take","levar"],["Bring it here.","Traga isso aqui."],["Take it there.","Leve isso até lá."],["Can you bring me some water?","Você pode trazer um pouco de água para mim?"],["Take your umbrella with you.","Leve seu guarda-chuva com você."],["brought","trouxe"],["took","levou"],["I brought my bag.","Eu trouxe minha bolsa."]],
      "a2/58":[["someone","alguém"],["Someone is at the door.","Alguém está à porta."],["anyone","alguém (em perguntas)"],["Is anyone here?","Há alguém aqui?"],["nobody","ninguém"],["no one","ninguém"],["Nobody is here.","Ninguém está aqui."],["something","algo"],["I need something to eat.","Preciso de algo para comer."],["anything","algo (em perguntas)"],["Do you need anything?","Você precisa de algo?"],["nothing","nada"],["I have nothing to say.","Não tenho nada a dizer."]],
      "a2/59":[["belong to","pertencer a"],["This bag belongs to Ana.","Esta bolsa é da Ana."],["These keys belong to Leo.","Estas chaves são do Leo."],["Who does this phone belong to?","De quem é este celular?"],["This wallet doesn't belong to me.","Esta carteira não é minha."],["belong to me","pertencer a mim"],["belong to you","pertencer a você"],["belong to her","pertencer a ela"]],
      "a2/60":[["both","os dois, as duas"],["Both books are open.","Os dois livros estão abertos."],["all","todos, todas"],["All students are here.","Todos os alunos estão aqui."],["both the books","os dois livros"],["all the books","todos os livros"],["both of us","nós dois"],["all of us","todos nós"],["All of us study here.","Todos nós estudamos aqui."],["We both like reading.","Nós dois gostamos de ler."],["We all like reading.","Todos nós gostamos de ler."],["both…and…","tanto…quanto…"],["I study both English and French.","Eu estudo tanto inglês quanto francês."]],
      "a2/61":[["How long does it take?","Quanto tempo demora?"],["It takes ten minutes.","Demora dez minutos."],["How long does it take to cook rice?","Quanto tempo demora para cozinhar arroz?"],["It takes me twenty minutes to get to work.","Levo vinte minutos para chegar ao trabalho."],["It took an hour.","Demorou uma hora."],["how long","quanto tempo"],["what time","que horas"]],
      "a2/62":[["The room looks clean.","A sala parece limpa."],["This cloud looks like a rabbit.","Esta nuvem parece um coelho."],["She looks tired.","Ela parece cansada."],["He looks like his father.","Ele se parece com o pai."],["What does he look like?","Como é a aparência dele?"],["He has short hair.","Ele tem cabelo curto."],["She looks happy.","Ela parece feliz."]],
      "a2/63":[["How far is it?","Qual é a distância?"],["How far is it to the lake?","Qual é a distância até o lago?"],["How far is it from here to town?","Qual é a distância daqui até a cidade?"],["It's three kilometers away.","Fica a três quilômetros de distância."],["It isn't far from here.","Não fica longe daqui."],["It's near the station.","Fica perto da estação."],["meters","metros"],["kilometers","quilômetros"]],
      "a2/64":[["sound","som"],["I heard a strange sound.","Ouvi um som estranho."],["The music sounds loud.","A música soa alta."],["His voice sounds tired.","A voz dele parece cansada."],["It sounds like a train.","Parece o som de um trem."],["How does it sound?","Como soa?"],["It sounds great.","Soa ótimo."],["sounds good","soa bem"],["sounds like rain","parece o som de chuva"]],
      "a2/65":[["another","mais um, outro"],["I need another chair.","Preciso de mais uma cadeira."],["Do you have other colors?","Você tem outras cores?"],["the other","o outro, a outra"],["One bag is blue. The other is red.","Uma bolsa é azul. A outra é vermelha."],["Can I have another brush?","Posso pegar outro pincel?"],["Let's finish this another day.","Vamos terminar isso outro dia."],["another chair","outra cadeira"],["other chairs","outras cadeiras"]],
      "a2/66":[["interested in","interessado em"],["I'm interested in science.","Tenho interesse em ciência."],["afraid of","com medo de"],["He's afraid of spiders.","Ele tem medo de aranhas."],["ready for","pronto para"],["We're ready for the trip.","Estamos prontos para a viagem."],["late for","atrasado para"],["She's late for class.","Ela está atrasada para a aula."],["full of","cheio de"],["The box is full of books.","A caixa está cheia de livros."],["different from","diferente de"],["My cup is different from yours.","Minha xícara é diferente da sua."]],
      "a2/67":[["Hello, this is Ana.","Olá, aqui é a Ana."],["Can I speak to Mr. Brown?","Posso falar com o Sr. Brown?"],["He's not here right now.","Ele não está aqui agora."],["Can I leave a message?","Posso deixar um recado?"],["Can you call me back?","Você pode me ligar de volta?"],["I'll call again later.","Vou ligar de novo mais tarde."],["Thank you. Goodbye.","Obrigado. Até logo."]],
      "a2/68":[["I'd like to book an appointment.","Gostaria de marcar um horário."],["Are you free on Friday?","Você está livre na sexta-feira?"],["Is ten o'clock OK?","Às dez horas está bom?"],["Friday at ten, please.","Sexta-feira às dez, por favor."],["Can we change the time?","Podemos mudar o horário?"],["Can I have your name, please?","Pode me dizer seu nome, por favor?"]],
      "a2/69":[["a bottle of water","uma garrafa de água"],["Two bottles of water, please.","Duas garrafas de água, por favor."],["a cup of tea","uma xícara de chá"],["I'd like a cup of tea.","Gostaria de uma xícara de chá."],["a bag of flour","um pacote de farinha"],["We need two bags of flour.","Precisamos de dois pacotes de farinha."],["a piece of cake","um pedaço de bolo"],["Can I have a piece of cake?","Posso pegar um pedaço de bolo?"],["a slice of bread","uma fatia de pão"],["Two slices of bread.","Duas fatias de pão."],["a bar of chocolate","uma barra de chocolate"],["I bought a bar of chocolate.","Comprei uma barra de chocolate."]],
      "a2/70":[["My pencil is old.","Meu lápis é velho."],["I need a new one.","Preciso de um novo."],["These mugs are old.","Estas canecas são velhas."],["I need new ones.","Preciso de novas."],["I like the green one.","Gosto da verde."],["Which one is yours?","Qual é o seu?"],["This one, please.","Este, por favor."],["That one, please.","Aquele, por favor."],["a chair","uma cadeira"],["a new one","uma nova"]],
      "a2/71":[["wood","madeira"],["The table is made of wood.","A mesa é feita de madeira."],["metal","metal"],["These keys are made of metal.","Estas chaves são feitas de metal."],["plastic","plástico"],["This bowl is made of plastic.","Esta tigela é feita de plástico."],["glass","vidro"],["The vase is made of glass.","O vaso é feito de vidro."],["paper","papel"],["The bag is made of paper.","A sacola é feita de papel."],["What is it made of?","De que material é feito?"],["It's made of wood.","É feito de madeira."]],
      "a2/72":[["I lost my wallet.","Perdi minha carteira."],["I missed the bus.","Perdi o ônibus."],["I miss my family.","Sinto falta da minha família."],["I missed my English class.","Faltei à minha aula de inglês."],["Did you lose your keys?","Você perdeu suas chaves?"],["lose","perder"],["lost","perdeu"],["miss","perder, sentir falta"],["missed","perdeu, faltou"]],
      "a2/73":[["Remember to take your ticket.","Lembre-se de levar seu ingresso."],["Don't forget to close the window.","Não se esqueça de fechar a janela."],["I forgot my umbrella.","Esqueci meu guarda-chuva."],["Did you remember to call Ana?","Você se lembrou de ligar para Ana?"],["I remembered to buy bread.","Lembrei-me de comprar pão."],["I forgot to send the email.","Esqueci de enviar o e-mail."]],
      "a2/74":[["What a lovely garden!","Que jardim lindo!"],["What an interesting book!","Que livro interessante!"],["What beautiful flowers!","Que flores bonitas!"],["What nice weather!","Que tempo agradável!"],["What a surprise!","Que surpresa!"],["What a great idea!","Que ótima ideia!"]],
      "a2/75":[["Please hurry!","Por favor, apresse-se!"],["Don't hurry.","Não se apresse."],["We need to hurry.","Precisamos nos apressar."],["Wait for me, please.","Espere por mim, por favor."],["Can you wait five minutes?","Você pode esperar cinco minutos?"],["hurry","apressar-se"],["hurried","apressou-se"],["wait","esperar"],["waited","esperou"]],
      "a2/76":[["I drink water during lunch.","Bebo água durante o almoço."],["I drink water while I eat.","Bebo água enquanto como."],["I work during the day.","Trabalho durante o dia."],["I listen to music while I cook.","Ouço música enquanto cozinho."],["While Ana cooks, I wash the dishes.","Enquanto Ana cozinha, lavo a louça."],["during lunch","durante o almoço"],["while I eat","enquanto como"]],
      "a2/77":[["What else do you need?","Do que mais você precisa?"],["Do you need anything else?","Você precisa de mais alguma coisa?"],["Ask someone else.","Pergunte a outra pessoa."],["I want something else.","Quero outra coisa."],["Where else can we go?","Aonde mais podemos ir?"],["Everyone else is ready.","Todos os outros estão prontos."]],
      "a2/78":[["almost","quase"],["I'm almost ready.","Estou quase pronto."],["She's almost thirty.","Ela tem quase trinta anos."],["Almost all the books are new.","Quase todos os livros são novos."],["I walk almost every day.","Caminho quase todos os dias."],["I almost missed the bus.","Quase perdi o ônibus."],["These two cups are almost the same.","Estas duas xícaras são quase iguais."]],
      "a2/79":[["except","exceto"],["Everyone is here except Ana.","Todos estão aqui, exceto Ana."],["The shop opens every day except Sunday.","A loja abre todos os dias, exceto domingo."],["I packed everything except my hat.","Coloquei tudo na mala, exceto meu chapéu."],["I eat all fruit except bananas.","Como todas as frutas, exceto bananas."],["The rooms are clean except the kitchen.","Os cômodos estão limpos, exceto a cozinha."],["Everyone is here except for Ana.","Todos estão aqui, exceto Ana."]],
      "a2/80":[["still","ainda"],["I'm still hungry.","Ainda estou com fome."],["Ana is still here.","Ana ainda está aqui."],["I still walk to work.","Ainda vou a pé para o trabalho."],["Do you still live here?","Você ainda mora aqui?"],["I can still help.","Ainda posso ajudar."]],
      "a2/81":[["each other","uns aos outros"],["We help each other.","Nós ajudamos uns aos outros."],["They talk to each other.","Eles conversam entre si."],["We call each other on Sundays.","Nós ligamos uns para os outros aos domingos."],["We write to each other.","Nós escrevemos uns para os outros."],["We learn from each other.","Aprendemos uns com os outros."]],
      "a2/82":[["myself","a mim mesmo"],["I bought myself a book.","Comprei um livro para mim."],["yourself","a si mesmo"],["Look at yourself.","Olhe para si mesmo."],["himself","a si mesmo"],["He saw himself.","Ele viu a si mesmo."],["herself","a si mesma"],["She saw herself.","Ela viu a si mesma."],["itself","a si mesmo"],["The cat washed itself.","O gato se limpou."],["ourselves","a nós mesmos"],["We made ourselves tea.","Fizemos chá para nós."],["yourselves","a vocês mesmos"],["You made yourselves tea.","Vocês fizeram chá para si."],["themselves","a si mesmos"],["They bought themselves coats.","Eles compraram casacos para si mesmos."]],
      "a2/83":[["maybe","talvez"],["perhaps","talvez"],["Maybe Ana is at home.","Talvez Ana esteja em casa."],["Perhaps the shop is closed.","Talvez a loja esteja fechada."],["Maybe it will rain.","Talvez chova."],["Perhaps I can help.","Talvez eu possa ajudar."],["Can you come tomorrow?","Você pode vir amanhã?"],["Maybe.","Talvez."]],
      "a2/84":[["alone","sozinho, sozinha"],["I'm alone at home.","Estou sozinho em casa."],["She travels alone.","Ela viaja sozinha."],["I like to work alone.","Gosto de trabalhar sozinho."],["Are you alone?","Você está sozinho?"],["I don't live alone.","Não moro sozinho."]],
      "a2/85":[["at least","pelo menos, no mínimo"],["We need at least three chairs.","Precisamos de pelo menos três cadeiras."],["I need at least ten minutes.","Preciso de pelo menos dez minutos."],["It costs at least twenty dollars.","Custa pelo menos vinte dólares."],["She's at least eighteen.","Ela tem pelo menos dezoito anos."],["We walked at least five kilometers.","Caminhamos pelo menos cinco quilômetros."]],
      "a2/86":[["I'm sure.","Tenho certeza."],["I'm not sure.","Não tenho certeza."],["Are you sure?","Você tem certeza?"],["She's sure of the answer.","Ela tem certeza da resposta."],["Can you help me?","Você pode me ajudar?"],["Sure!","Claro!"],["I'm sure that Ana is at home.","Tenho certeza de que Ana está em casa."]],
      "a2/87":[["somewhere","em algum lugar"],["I left my bag somewhere.","Deixei minha bolsa em algum lugar."],["Is there anywhere to sit?","Há algum lugar para sentar?"],["I can't find my hat anywhere.","Não consigo encontrar meu chapéu em lugar nenhum."],["everywhere","em toda parte"],["There are flowers everywhere.","Há flores por toda parte."],["You can sit anywhere.","Você pode sentar em qualquer lugar."],["Let's go somewhere quiet.","Vamos a um lugar tranquilo."]],
      "a2/88":[["I hope you like the cake.","Espero que você goste do bolo."],["I hope (that) Ana is at home.","Espero que Ana esteja em casa."],["I hope you have a nice day.","Espero que você tenha um bom dia."],["I hope it doesn't rain.","Espero que não chova."],["Will Ana come?","Ana virá?"],["I hope so.","Espero que sim."],["Will it rain?","Vai chover?"],["I hope not.","Espero que não."]],
      "a2/89":[["You can keep this photo.","Você pode ficar com esta foto."],["I keep my keys in a drawer.","Guardo minhas chaves em uma gaveta."],["Keep quiet, please.","Fique em silêncio, por favor."],["Keep your hands clean.","Mantenha suas mãos limpas."],["I kept the old letters.","Guardei as cartas antigas."],["What do you keep in this box?","O que você guarda nesta caixa?"]],
      "a2/90":[["We share an office.","Dividimos um escritório."],["Let's share a pizza.","Vamos dividir uma pizza."],["I share an apartment with Ana.","Divido um apartamento com Ana."],["Can we share this table?","Podemos dividir esta mesa?"],["He doesn't share his bike.","Ele não compartilha a bicicleta dele."],["We shared a sandwich.","Dividimos um sanduíche."]],
      "a2/91":[["I offer to help.","Eu me ofereço para ajudar."],["She offers to cook.","Ela se oferece para cozinhar."],["They offered to clean the room.","Eles se ofereceram para limpar o cômodo."],["He didn't offer to help.","Ele não se ofereceu para ajudar."],["Did Ana offer to drive?","Ana se ofereceu para dirigir?"],["I'll offer to carry the box.","Vou me oferecer para carregar a caixa."]],
      "a2/92":[["I try to speak English.","Tento falar inglês."],["She tries to help.","Ela tenta ajudar."],["Try not to be late.","Tente não se atrasar."],["I tried to call Ana.","Tentei ligar para Ana."],["Did you try to open the door?","Você tentou abrir a porta?"],["Try again!","Tente novamente!"]],
      "a2/93":[["tall","alto"],["taller","mais alto"],["Ana is taller than Leo.","Ana é mais alta que Leo."],["This book is more interesting.","Este livro é mais interessante."],["My car is faster than yours.","Meu carro é mais rápido que o seu."],["good","bom"],["better","melhor"],["bad","ruim"],["worse","pior"],["big","grande"],["bigger","maior"],["happy","feliz"],["happier","mais feliz"],["My bike is faster than yours.","Minha bicicleta é mais rápida que a sua."]],
      "a2/94":[["the tallest","o mais alto"],["Leo is the tallest in the class.","Leo é o mais alto da turma."],["the most beautiful","a mais bonita"],["This is the most interesting book.","Este é o livro mais interessante."],["the best","o melhor"],["the worst","o pior"],["the biggest","o maior"],["the happiest","o mais feliz"],["She is the tallest student in class.","Ela é a aluna mais alta da turma."]]
,
      "b1/6":[["I have visited London.","Eu já visitei Londres."],["seen","visto"],["been","sido, estado"],["done","feito"],["eaten","comido"],["I have seen that movie.","Eu já vi esse filme."],["She has finished.","Ela terminou."],["We have been to Chile.","Nós já fomos ao Chile."],["They have lived here for two years.","Eles moram aqui há dois anos."]],
      "b1/7":[["Have you ever been to Paris?","Você já foi a Paris?"],["Yes, I have.","Sim, já."],["No, I haven't.","Não."],["No, never.","Não, nunca."],["eaten sushi","comido sushi"],["flown","andado de avião"],["met a famous person","conhecido alguém famoso"],["Have you ever eaten sushi?","Você já comeu sushi?"],["Has she ever flown?","Ela já andou de avião?"],["I have never seen snow.","Eu nunca vi neve."],["Have you ever met a famous person?","Você já conheceu alguém famoso?"],["Have you ever been to London?","Você já foi a Londres?"],["Have you ever seen snow?","Você já viu neve?"]],
      "b1/8":[["ever","já, alguma vez"],["never","nunca"],["Have you ever tried it?","Você já experimentou?"],["I have never tried it.","Eu nunca experimentei."],["have ever seen","já ter visto"],["have never seen","nunca ter visto"],["Have you ever been late?","Você já se atrasou?"],["She has never driven.","Ela nunca dirigiu."],["It's the best food I have ever eaten.","É a melhor comida que eu já comi."],["I have never lost my keys.","Eu nunca perdi minhas chaves."]],
      "b1/9":[["already","já"],["yet","ainda, já"],["I have already eaten.","Eu já comi."],["I haven't eaten yet.","Eu ainda não comi."],["Have you eaten yet?","Você já comeu?"],["She has already left.","Ela já saiu."],["They haven't arrived yet.","Eles ainda não chegaram."],["Have you finished yet?","Você já terminou?"],["I've already done my homework.","Eu já fiz minha lição."]],
      "b1/10":[["for two years","há dois anos"],["for a week","há uma semana"],["since 2020","desde 2020"],["since Monday","desde segunda"],["I have lived here for 5 years.","Moro aqui há 5 anos."],["I have known her since 2019.","Eu a conheço desde 2019."],["We have been married for ten years.","Somos casados há dez anos."],["She has worked here since January.","Ela trabalha aqui desde janeiro."],["How long have you studied English?","Há quanto tempo você estuda inglês?"],["For six months.","Há seis meses."]],
      "b1/11":[["I saw it yesterday.","Eu vi ontem."],["I have seen it.","Eu já vi."],["yesterday","ontem"],["last week","semana passada"],["in 2020","em 2020"],["ever","alguma vez"],["never","nunca"],["already","já"],["yet","ainda, já"],["I lost my keys yesterday.","Perdi minhas chaves ontem."],["I have lost my keys!","Perdi minhas chaves!"],["She went to Paris in 2019.","Ela foi a Paris em 2019."],["I have visited Rome.","Eu já visitei Roma."],["I went there in 2018.","Fui lá em 2018."]],
      "b1/12":[["I'm going to travel in July.","Vou viajar em julho."],["I'll get the phone!","Eu atendo!"],["Look! It's going to rain.","Olhe! Vai chover."],["I think it will rain.","Acho que vai chover."],["We're going to buy a car.","Vamos comprar um carro."],["I'll help you.","Eu te ajudo."],["It's going to be hot.","Vai fazer calor."],["I'm hungry.","Estou com fome."],["I'll make you a sandwich.","Vou fazer um sanduíche para você."]],
      "b1/13":[["I'm meeting Ana tomorrow.","Vou encontrar a Ana amanhã."],["We're flying on Friday.","Vamos viajar de avião na sexta."],["What are you doing tonight?","O que você vai fazer hoje à noite?"],["I'm seeing the doctor at 3.","Vou ao médico às 3."],["She's having a party on Saturday.","Ela vai dar uma festa no sábado."],["Are you working tomorrow?","Você vai trabalhar amanhã?"],["We're having dinner with my parents tonight.","Vamos jantar com meus pais hoje à noite."]],
      "b1/14":[["tomorrow","amanhã"],["the day after tomorrow","depois de amanhã"],["tonight","hoje à noite"],["next week","semana que vem"],["next month","mês que vem"],["next year","ano que vem"],["in two days","daqui a dois dias"],["in a few minutes","daqui a alguns minutos"],["See you next week.","Até a semana que vem."],["I'll call you in an hour.","Te ligo daqui a uma hora."],["We're traveling the day after tomorrow.","Viajamos depois de amanhã."],["The course starts next Monday.","O curso começa na segunda que vem."]],
      "b1/15":[["taller","mais alto"],["faster","mais rápido"],["bigger","maior"],["more expensive","mais caro"],["more beautiful","mais bonito"],["better","melhor"],["worse","pior"],["farther","mais longe"],["My brother is taller than me.","Meu irmão é mais alto que eu."],["This phone is more expensive.","Este celular é mais caro."],["Today is better than yesterday.","Hoje está melhor que ontem."],["A car is faster than a bike.","Um carro é mais rápido que uma bicicleta."]],
      "b1/16":[["the tallest","o mais alto"],["the fastest","o mais rápido"],["the most expensive","o mais caro"],["the most beautiful","o mais bonito"],["the best","o melhor"],["the worst","o pior"],["She is the best student.","Ela é a melhor aluna."],["It's the most famous city.","É a cidade mais famosa."],["That was the worst day.","Aquele foi o pior dia."],["Mount Everest is the highest mountain in the world.","O Everest é a montanha mais alta do mundo."],["the most important","o mais importante"]],
      "b1/17":[["as tall as","tão alto quanto"],["not as cold as","não tão frio quanto"],["as soon as possible","o quanto antes"],["as fast as possible","o mais rápido possível"],["She is as tall as her mom.","Ela é tão alta quanto a mãe."],["It's not as hot as yesterday.","Não está tão quente quanto ontem."],["Call me as soon as possible.","Me ligue o quanto antes."],["This book is as good as the movie.","Este livro é tão bom quanto o filme."],["He is as fast as me.","Ele é tão rápido quanto eu."],["It's not as expensive as the car.","Não é tão caro quanto o carro."]],
      "b1/18":[["too hot","quente demais"],["too expensive","caro demais"],["big enough","grande o suficiente"],["old enough","velho o suficiente"],["enough money","dinheiro suficiente"],["enough time","tempo suficiente"],["It's too late.","Está tarde demais."],["I'm not tall enough.","Não sou alto o suficiente."],["We don't have enough chairs.","Não temos cadeiras suficientes."],["This coffee is too hot to drink.","Este café está quente demais para beber."]],
      "b1/19":[["You should rest.","Você deveria descansar."],["You shouldn't skip breakfast.","Você não deveria pular o café da manhã."],["Should I call her?","Eu deveria ligar para ela?"],["You should drink more water.","Você deveria beber mais água."],["We shouldn't be late.","Não deveríamos nos atrasar."],["What should I do?","O que eu deveria fazer?"],["You look tired. You should go to bed early.","Você parece cansado. Deveria dormir cedo."],["You should take some medicine.","Você deveria tomar algum remédio."],["You should eat something.","Você deveria comer algo."],["You should hurry.","Você deveria se apressar."]],
      "b1/20":[["You must wear a helmet.","Você deve usar capacete."],["You mustn't use your phone here.","Você não pode usar o celular aqui."],["I must study tonight.","Eu preciso estudar hoje à noite."],["You mustn't smoke here.","Você não pode fumar aqui."],["Students must wear a uniform.","Os alunos devem usar uniforme."],["You mustn't touch the paintings.","Você não pode tocar nos quadros."],["You don't have to come.","Você não precisa vir."]],
      "b1/21":[["have to","ter que"],["don't have to","não precisar"],["I have to study.","Tenho que estudar."],["We have to be on time.","Temos que ser pontuais."],["I don't have to get up early.","Não preciso acordar cedo."],["You don't have to bring anything.","Você não precisa trazer nada."],["He has to go now.","Ele tem que ir agora."],["She has to wear a uniform.","Ela tem que usar uniforme."],["I have to work.","Tenho que trabalhar."],["You don't have to come.","Você não precisa vir."],["It's Sunday. I don't have to go to school.","É domingo. Eu não preciso ir para a escola."],["I have to help my mom in the evening.","Tenho que ajudar minha mãe à noite."],["You don't have to eat vegetables.","Você não precisa comer vegetais."],["You mustn't eat in class.","Você não pode comer na sala de aula."]],
      "b1/22":[["may","talvez, poder"],["might","talvez"],["They may help us.","Eles talvez nos ajudem."],["You may go.","Você pode ir."],["It might rain.","Pode chover."],["She may come later.","Ela talvez venha depois."],["He might be tired.","Ele talvez esteja cansado."]],
      "b1/23":[["If it rains…","Se chover…"],["If you study, you will pass.","Se você estudar, vai passar."],["You will pass if you study.","Você vai passar se estudar."],["If it rains, I'll stay home.","Se chover, fico em casa."],["If I have time, I'll call you.","Se eu tiver tempo, te ligo."],["If you're hungry, I'll make dinner.","Se você estiver com fome, eu faço o jantar."],["If we leave now, we won't be late.","Se sairmos agora, não vamos nos atrasar."]],
      "b1/24":[["If you heat ice, it melts.","Se você aquece o gelo, ele derrete."],["If I'm tired, I sleep.","Se estou cansado, durmo."],["if","se"],["when","quando"]],
      "b1/25":[["who","que, quem"],["which","que (coisas)"],["that","que"],["where","onde"],["whose","cujo"],["The man who called is here.","O homem que ligou está aqui."],["The book that I read…","O livro que eu li…"],["The girl. She sings.","A menina. Ela canta."]],
      "b1/26":[["who","que, quem (pessoas)"],["which","que (coisas)"],["that","que (pessoas e coisas)"],["The car which is red…","O carro que é vermelho…"],["A doctor is someone who helps people.","Um médico é alguém que ajuda as pessoas."],["The phone that I bought.","O celular que eu comprei."]],
      "b1/27":[["enjoy","curtir"],["like","gostar"],["finish","terminar"],["avoid","evitar"],["mind","se importar"],["good at singing","bom em cantar"],["I enjoy reading.","Curto ler."],["She finished working.","Ela terminou de trabalhar."],["Swimming is fun.","Nadar é divertido."],["I avoid eating late.","Evito comer tarde."]],
      "b1/28":[["want","querer"],["need","precisar"],["decide","decidir"],["hope","esperar"],["plan","planejar"],["to learn","para aprender"],["I want to travel.","Quero viajar."],["She decided to leave.","Ela decidiu ir embora."],["happy to help","feliz em ajudar"],["We plan to visit Rome.","Planejamos visitar Roma."]],
      "b1/29":[["used to","costumava"],["didn't use to","não costumava"],["I used to play soccer.","Eu costumava jogar futebol."],["She used to live here.","Ela morava aqui."]],
      "b1/30":[["isn't it?","né?"],["You're British, aren't you?","Você é britânico, né?"],["She can swim, can't she?","Ela sabe nadar, né?"],["He doesn't smoke, does he?","Ele não fuma, né?"],["They are ready, aren't they?","Eles estão prontos, né?"]],
      "b1/31":[["I think…","Eu acho…"],["In my opinion…","Na minha opinião…"],["I believe…","Eu acredito…"],["I guess…","Acho que…"],["because","porque"],["I think it's a good idea.","Acho que é uma boa ideia."]],
      "b1/32":[["What do you think?","O que você acha?"],["How do you feel about…?","O que você acha de…?"],["Do you agree?","Você concorda?"],["Why?","Por quê?"],["What's your opinion on this?","Qual sua opinião sobre isso?"],["Could you share your opinion?","Você poderia compartilhar sua opinião?"],["I'd love to hear your thoughts.","Adoraria ouvir sua opinião."]],
      "b1/33":[["I agree.","Concordo."],["Exactly!","Exatamente!"],["That's true.","É verdade."],["Me too.","Eu também."],["I see your point.","Entendo seu ponto."],["Absolutely!","Com certeza!"],["You're right!","Você tem razão!"],["So do I.","Eu também."],["Me neither.","Nem eu."]],
      "b1/34":[["I see, but…","Entendo, mas…"],["I'm not sure I agree.","Não sei se concordo."],["I understand, however…","Entendo, porém…"],["That's a good point, but…","É um bom ponto, mas…"],["TV is a waste of time.","TV é uma perda de tempo."]],
      "b1/35":[["because","porque"],["since","já que"],["as","como"],["so","então"],["that's why","por isso"],["I'm late because of traffic.","Estou atrasado por causa do trânsito."],["Since it's raining, we'll stay.","Já que está chovendo, vamos ficar."],["because of","por causa de"]],
      "b1/36":[["One day…","Um dia…"],["A few years ago…","Alguns anos atrás…"],["So, guess what happened…","Então, adivinha o que aconteceu…"]],
      "b1/37":[["first","primeiro"],["then","então"],["after that","depois disso"],["next","em seguida"],["finally","finalmente"],["in the end","no fim"],["suddenly","de repente"],["meanwhile","enquanto isso"],["First I woke up, then I…","Primeiro acordei, depois…"]],
      "b1/38":[["I've been to…","Eu já fui a…"],["amazing","incrível"],["boring","chato"],["exciting","empolgante"],["It was an amazing trip.","Foi uma viagem incrível."],["I've never done anything like that.","Nunca fiz nada assim."],["bored","entediado"]],
      "b1/39":[["I have a problem with…","Tenho um problema com…"],["The thing is…","A questão é…"],["My phone isn't working.","Meu celular não está funcionando."]],
      "b1/40":[["You should study every day.","Você deveria estudar todos os dias."],["You shouldn't stay up late.","Você não deveria ficar acordado até tarde."],["Why don't you…?","Por que você não…?"],["If I were you, I'd…","Se eu fosse você, eu…"],["You could…","Você poderia…"],["You should see a doctor.","Você deveria ir ao médico."],["If I were you, I'd take a short break.","Se eu fosse você, eu tiraria uma pausa."]]
,
      "b1/41":[["Let's…","Vamos…"],["How about…?","Que tal…?"],["Why don't we…?","Por que a gente não…?"],["Shall we…?","Vamos…?"],["How about going out?","Que tal sair?"],["Why don't we start now?","Por que a gente não começa agora?"],["Sure!","Claro!"],["Yes, let's!","Sim, vamos!"],["Sorry, I can't.","Desculpe, não posso."],["Maybe another time.","Talvez outra hora."],["Let's watch a movie.","Vamos assistir a um filme."],["How about watching a movie?","Que tal assistir a um filme?"],["Let's go to the park.","Vamos ao parque."],["How about going to the park?","Que tal ir ao parque?"],["Let's have lunch out.","Vamos almoçar fora."],["How about having lunch out?","Que tal almoçar fora?"]],
      "b1/42":[["Sorry?","Como?"],["Could you repeat that?","Pode repetir?"],["What do you mean?","Como assim?"],["Do you mean…?","Você quer dizer…?"],["So you're saying…","Então você está dizendo…"],["I think the meeting is at 3 p.m.","Acho que a reunião é às três da tarde."],["Sorry? At what time?","Como? A que horas?"],["At 3 p.m.","Às três da tarde."],["Could you say that again?","Poderia dizer isso de novo?"]],
      "b1/43":[["Well…","Bem…"],["Let me think…","Deixa eu pensar…"],["That's a good question.","Boa pergunta."],["How can I put it…","Como posso dizer…"],["What do you think about this topic?","O que você acha deste assunto?"],["I believe it's very important because it affects our daily lives.","Acredito que seja muito importante porque afeta nossa vida cotidiana."]],
      "b1/44":[["And you?","E você?"],["Really?","Sério?"],["That's interesting!","Que interessante!"],["I love traveling.","Adoro viajar."],["That's amazing!","Que incrível!"],["Where was your last trip?","Onde foi sua última viagem?"],["That's great! Where do you like to go?","Que ótimo! Aonde você gosta de ir?"],["Nice! How often do you travel?","Legal! Com que frequência você viaja?"],["Awesome! What was your last trip like?","Incrível! Como foi sua última viagem?"]],
      "b1/45":[["weather","clima"],["weekend","fim de semana"],["work","trabalho"],["Nice weather today!","Que tempo bom hoje!"],["How's it going?","Como vão as coisas?"],["Hi!","Oi!"]],
      "b1/46":[["job","emprego"],["career","carreira"],["salary","salário"],["boss","chefe"],["colleague","colega"],["promotion","promoção"],["apply","candidatar-se"],["hire","contratar"],["quit","pedir demissão"],["I got a promotion.","Fui promovido."],["She got a promotion and now she's the team leader.","Ela foi promovida e agora é a líder da equipe."],["What's your job?","Qual é seu emprego?"],["Where do you work?","Onde você trabalha?"],["Do you like your job?","Você gosta do seu emprego?"],["What are your career goals?","Quais são seus objetivos profissionais?"],["I have a full-time job at a marketing company.","Tenho um emprego de tempo integral em uma empresa de marketing."],["She works from home on Fridays.","Ela trabalha de casa às sextas."],["He got a promotion last month.","Ele foi promovido no mês passado."]],
      "b1/47":[["degree","diploma"],["subject","matéria"],["exam","prova"],["homework","lição de casa"],["grade","nota"],["study","estudar"],["pass","passar"],["fail","reprovar"],["graduate","se formar"],["I'm studying for an exam.","Estou estudando pra uma prova."],["Ana is studying for her math exam.","Ana está estudando para a prova de matemática."],["She wants to pass and graduate next year.","Ela quer passar e se formar no ano que vem."],["Elementary School","ensino fundamental"],["High School","ensino médio"],["University","universidade"],["Postgraduate","pós-graduação"],["take an exam","fazer prova"]],
      "b1/48":[["device","aparelho"],["app","aplicativo"],["download","baixar"],["update","atualização"],["password","senha"],["install","instalar"],["charge","carregar"],["log in","entrar"],["log out","sair"],["My phone needs an update.","Meu celular precisa de atualização."],["I downloaded a new app and it works great!","Eu baixei um novo aplicativo e ele funciona muito bem!"]],
      "b1/49":[["post","postar"],["follow","seguir"],["like","curtir"],["share","compartilhar"],["comment","comentar"],["scroll","rolar"],["upload","enviar"],["tag","marcar"],["unfollow","deixar de seguir"],["I posted a photo.","Postei uma foto."],["I uploaded a photo and tagged my friend.","Eu enviei uma foto e marquei meu amigo."],["What do you usually post online?","O que você costuma postar na internet?"],["Who do you follow on social media?","Quem você segue nas redes sociais?"],["Do you like sharing your photos?","Você gosta de compartilhar suas fotos?"]],
      "b1/50":[["trip","viagem"],["flight","voo"],["sightseeing","passeio turístico"],["souvenir","lembrança"],["luggage","bagagem"],["book","reservar"],["pack","fazer as malas"],["explore","explorar"],["We booked a trip to Italy.","Reservamos uma viagem à Itália."],["We packed our luggage and explored the city.","Fizemos as malas e exploramos a cidade."],["We bought souvenirs and took lots of photos!","Compramos lembranças e tiramos muitas fotos!"],["Where would you like to travel?","Para onde você gostaria de viajar?"],["How do you usually plan your trips?","Como você costuma planejar suas viagens?"],["What places do you want to visit?","Quais lugares você quer visitar?"],["travel","viajar, viagem em geral"],["journey","viagem, percurso"]],
      "b1/51":[["exercise","exercício"],["diet","dieta"],["sleep","sono"],["stress","estresse"],["habit","hábito"],["work out","malhar"],["relax","relaxar"],["take care","se cuidar"],["I try to exercise daily.","Tento me exercitar todo dia."],["Drink water.","Beba água."],["Sleep well.","Durma bem."],["healthy","saudável"]],
      "b1/52":[["pollution","poluição"],["recycling","reciclagem"],["climate","clima"],["waste","lixo, desperdício"],["energy","energia"],["recycle","reciclar"],["reduce","reduzir"],["save","economizar"],["We should recycle more.","Deveríamos reciclar mais."],["global warming","aquecimento global"],["solar energy","energia solar"],["reduce, reuse, recycle","reduzir, reutilizar, reciclar"]],
      "b1/53":[["friend","amigo"],["partner","parceiro"],["couple","casal"],["trust","confiança"],["argument","discussão"],["meet","conhecer"],["get along","se dar bem"],["break up","terminar"],["We get along well.","A gente se dá bem."],["kind","gentil"],["funny","engraçado"],["loyal","leal"],["get along with","se dar bem com"]],
      "b1/54":[["She has been working all morning.","Ela está trabalhando a manhã toda."],["I have been studying for two hours.","Estou estudando há duas horas."],["I have been waiting.","Estou esperando."]],
      "b1/55":[["have done","ter feito"],["have been doing","estar fazendo"],["know","saber, conhecer"],["I have been cleaning the kitchen.","Estou limpando a cozinha há algum tempo."],["I have cleaned the kitchen.","Eu limpei a cozinha."],["She has been studying.","Ela está estudando."]],
      "b1/56":[["before","antes"],["already","já"],["They had eaten before the movie.","Eles tinham comido antes do filme."],["When I arrived, she had left.","Quando cheguei, ela já tinha saído."],["He had finished before noon.","Ele tinha terminado antes do meio-dia."]],
      "b1/57":[["She called after she had finished.","Ela ligou depois de terminar."],["I arrived after the train had left.","Cheguei depois que o trem partiu."],["When I got home, he had gone.","Quando cheguei em casa, ele já tinha ido embora."]],
      "b1/58":[["If I were you…","Se eu fosse você…"],["If she knew, she would help.","Se ela soubesse, ajudaria."],["If I had time, I would travel.","Se eu tivesse tempo, viajaria."],["If I won, I would buy a car.","Se eu ganhasse, compraria um carro."]],
      "b1/59":[["rains","chove"],["rained","choveu"],["If it rained, I would stay home.","Se chovesse, eu ficaria em casa."],["If it rains, I will stay home.","Se chover, ficarei em casa."],["If I were rich, I would travel.","Se eu fosse rico, viajaria."]],
      "b1/60":[["unless","a menos que"],["as long as","desde que"],["You can stay as long as you help.","Pode ficar, desde que ajude."],["I will go unless it rains.","Eu irei, a menos que chova."],["I will walk unless it rains.","Vou caminhar, a menos que chova."]],
      "b1/61":[["say something","dizer algo"],["tell someone something","contar algo a alguém"],["He said he liked the movie.","Ele disse que gostou do filme."],["Ana said that she was tired.","Ana disse que estava cansada."],["She said she was busy.","Ela disse que estava ocupada."]],
      "b1/62":[["where","onde"],["what","o quê"],["why","por quê"],["She asked where I lived.","Ela perguntou onde eu morava."],["He asked if I was ready.","Ele perguntou se eu estava pronto."],["He asked if I was okay.","Ele perguntou se eu estava bem."]],
      "b1/63":[["The rooms are cleaned daily.","Os quartos são limpos diariamente."],["English is spoken here.","Inglês é falado aqui."],["The emails are sent daily.","Os e-mails são enviados diariamente."]],
      "b1/64":[["The tickets were sold yesterday.","Os ingressos foram vendidos ontem."],["The bridge was built in 1990.","A ponte foi construída em 1990."],["The door was opened.","A porta foi aberta."]],
      "b1/65":[["Could you tell me…?","Poderia me dizer…?"],["Do you know…?","Você sabe…?"],["Do you know what time it starts?","Você sabe a que horas começa?"],["Could you tell me where she lives?","Poderia me dizer onde ela mora?"],["Do you know where he works?","Você sabe onde ele trabalha?"]],
      "b1/66":[["must","deve (quase certeza)"],["might","talvez"],["can't","não pode ser"],["She might be late.","Ela talvez se atrase."],["He must be at home.","Ele deve estar em casa."],["His lights are on. He must be home.","As luzes dele estão acesas. Ele deve estar em casa."]],
      "b1/67":[["might","talvez"],["may","talvez"],["could","poderia"],["We could arrive early.","Podemos chegar cedo."],["It might snow tonight.","Talvez neve esta noite."],["They might come tomorrow.","Talvez eles venham amanhã."]],
      "b1/68":[["must","deve"],["have to","ter que"],["should","deveria"],["mustn't","é proibido"],["don't have to","não precisa"],["You should drink more water.","Você deveria beber mais água."],["You have to wear a helmet.","Você tem que usar capacete."],["It is a rule. You have to wear a badge.","É uma regra. Você tem que usar um crachá."]],
      "b1/69":[["be used to","estar acostumado"],["get used to","se acostumar"],["She is getting used to her job.","Ela está se acostumando ao trabalho."],["I am used to waking up early.","Estou acostumado a acordar cedo."]],
      "b1/70":[["stop doing","parar de fazer"],["stop to do","parar para fazer"],["I stopped to answer the phone.","Parei para atender ao telefone."],["I stopped smoking.","Parei de fumar."],["I stopped to buy coffee.","Parei para comprar café."]]
,
      "b1/71":[["bored","entediado"],["boring","entediante"],["excited","animado"],["exciting","empolgante"],["This lesson is interesting.","Esta lição é interessante."],["I am interested in art.","Tenho interesse por arte."],["The movie is boring.","O filme é entediante."]],
      "b1/72":[["so tired","tão cansado"],["such a tiring day","um dia tão cansativo"],["It was such a nice day!","Foi um dia tão agradável!"],["The test was so easy!","A prova foi tão fácil!"],["It was such a good film.","Foi um filme tão bom."]],
      "b1/73":[["although","embora"],["however","porém"],["It rained. However, we went out.","Choveu. Porém, saímos."],["Although it rained, we went out.","Embora chovesse, saímos."],["Although I was tired, I studied.","Embora estivesse cansado, estudei."]],
      "b1/74":[["despite","apesar de"],["in spite of","apesar de"],["In spite of feeling tired, she ran.","Apesar de se sentir cansada, correu."],["Despite the rain, we walked.","Apesar da chuva, caminhamos."],["Despite the traffic, I arrived.","Apesar do trânsito, cheguei."]],
      "b1/75":[["either","um dos dois"],["neither","nenhum dos dois"],["either of","qualquer um dos dois"],["neither of","nenhum dos dois"],["either…or","ou…ou"],["neither…nor","nem…nem"],["Neither answer is correct.","Nenhuma das duas respostas está correta."],["Either option is fine.","Qualquer uma das duas opções serve."],["Neither choice is good.","Nenhuma das duas escolhas é boa."]],
      "b1/76":[["each","cada um"],["every","cada, todos"],["each of the students","cada um dos alunos"],["Every room has a window.","Todos os quartos têm uma janela."],["Each student got a book.","Cada aluno recebeu um livro."],["Every student has a book.","Cada aluno tem um livro."]],
      "b1/77":[["a few","alguns"],["a little","um pouco"],["a few friends","alguns amigos"],["a little water","um pouco de água"],["We have a little time.","Temos um pouco de tempo."],["I have a few questions.","Tenho algumas perguntas."],["I need a little water.","Preciso de um pouco de água."]],
      "b1/78":[["So do I.","Eu também."],["Neither do I.","Eu também não."],["Me too.","Eu também."],["Me neither.","Nem eu."],["I don't smoke. Neither do I.","Não fumo. Eu também não."],["I like coffee. So do I.","Gosto de café. Eu também."],["I don't drive.","Não dirijo."]],
      "b1/79":[["also","também"],["in addition","além disso"],["as well","também"],["She speaks French as well.","Ela também fala francês."],["I study English. I also read daily.","Estudo inglês. Também leio todos os dias."],["He likes tea as well.","Ele também gosta de chá."]],
      "b1/80":[["to","para"],["in order to","a fim de"],["for work","para o trabalho"],["She called in order to confirm.","Ela ligou para confirmar."],["I study to get a better job.","Estudo para conseguir emprego melhor."],["I went out to buy milk.","Saí para comprar leite."]],
      "b1/81":[["so","então"],["therefore","portanto"],["as a result","como resultado"],["It rained. Therefore, we stayed.","Choveu. Portanto, ficamos."],["I was tired, so I rested.","Estava cansado, então descansei."],["It was late, so we left.","Era tarde, então saímos."]],
      "b1/82":[["prefer","preferir"],["would rather","preferiria"],["I would rather stay home.","Eu preferiria ficar em casa."],["I prefer tea to coffee.","Prefiro chá a café."],["I'd rather leave now.","Eu preferiria sair agora."]],
      "b1/83":[["hope","esperar"],["wish","desejar"],["I hope so.","Espero que sim."],["I wish I had more time.","Queria ter mais tempo."],["I hope you pass the test.","Espero que você passe na prova."],["I hope you feel better soon.","Espero que você melhore logo."]],
      "b1/84":[["faster","mais rápido"],["more carefully","com mais cuidado"],["better","melhor"],["well","bem"],["badly","mal"],["worse","pior"],["He drives more carefully now.","Ele dirige com mais cuidado agora."],["She runs faster than me.","Ela corre mais rápido que eu."],["She speaks more clearly than I do.","Ela fala com mais clareza do que eu."]],
      "b1/85":[["get up","levantar-se"],["get on","entrar (em transporte)"],["get along","dar-se bem"],["get on the bus","entrar no ônibus"],["We get along well.","Nós nos damos bem."],["I get up at seven.","Eu me levanto às sete."]],
      "b1/86":[["take off","decolar, tirar"],["take care of","cuidar de"],["take back","devolver, retirar algo dito"],["I take care of my dog.","Eu cuido do meu cachorro."],["The plane took off early.","O avião decolou cedo."],["The plane will take off.","O avião vai decolar."]],
      "b1/87":[["look for","procurar"],["look after","cuidar de"],["look up","consultar informação"],["look at","olhar para"],["Can you look after my cat?","Pode cuidar do meu gato?"],["I am looking for my keys.","Estou procurando minhas chaves."],["I need to look up this word.","Preciso consultar esta palavra."]],
      "b1/88":[["turn on","ligar"],["turn off","desligar"],["turn down","recusar, abaixar o volume"],["turn up","aumentar o volume"],["Could you turn it down?","Você poderia abaixar o volume?"],["She turned down the offer.","Ela recusou a oferta."],["Please turn off the light.","Por favor, apague a luz."],["Turn off the TV.","Desligue a TV."]],
      "b1/89":[["put on","vestir"],["put off","adiar"],["put away","guardar no lugar"],["We put off the meeting.","Adiamos a reunião."],["Put on your jacket.","Vista sua jaqueta."],["Don't put off the task.","Não adie a tarefa."]],
      "b1/90":[["go on","continuar"],["go back","voltar"],["go out","sair"],["went","foi"],["We went out last night.","Saímos ontem à noite."],["Please go on with your story.","Por favor, continue sua história."],["Let's go out tonight.","Vamos sair hoje à noite."]],
      "b1/91":[["make a decision","tomar uma decisão"],["do homework","fazer a lição de casa"],["make plans","fazer planos"],["do exercise","fazer exercício"],["I need to do the dishes.","Preciso lavar a louça."],["I made a mistake.","Cometi um erro."],["I need to make a decision.","Preciso tomar uma decisão."]],
      "b1/92":[["take a break","fazer uma pausa"],["get ready","preparar-se"],["get home","chegar em casa"],["take a bus","pegar ônibus"],["I need to get ready.","Preciso me preparar."],["Let's take a break.","Vamos fazer uma pausa."]],
      "b1/93":[["heavy rain","chuva forte"],["strong coffee","café forte"],["make progress","progredir"],["There was heavy rain.","Houve chuva forte."],["We made good progress.","Fizemos um bom progresso."]],
      "b1/94":[["a piece of cake","muito fácil"],["under the weather","indisposto"],["I feel under the weather.","Não estou me sentindo bem."],["The test was a piece of cake.","A prova foi muito fácil."],["It was easy, a piece of cake.","Foi fácil, muito fácil."]],
      "b1/95":[["Hi","Oi"],["Hello","Olá"],["wanna","querer (informal)"],["want to","querer"],["Can you give me a hand?","Pode me dar uma mãozinha?"],["Could you help me, please?","Você poderia me ajudar, por favor?"],["Could you assist me?","Você poderia me auxiliar?"]],
      "b1/96":[["Dear…","Prezado(a)…"],["I am writing to…","Escrevo para…"],["Best regards","Atenciosamente"],["Thank you for your time.","Obrigado pelo seu tempo."],["I am writing to confirm our meeting.","Escrevo para confirmar nossa reunião."]],
      "b1/97":[["I have experience in…","Tenho experiência em…"],["I am good at…","Sou bom em…"],["strengths","pontos fortes"],["goals","objetivos"],["I am good at solving problems.","Sou bom em resolver problemas."],["I have experience in sales.","Tenho experiência em vendas."],["I am good at organizing.","Sou bom em organizar."]],
      "b1/98":[["May I add something?","Posso acrescentar algo?"],["Could you clarify?","Poderia esclarecer?"],["Let's move on to the next topic.","Vamos passar ao próximo assunto."],["Could you clarify that point?","Você poderia esclarecer esse ponto?"]],
      "b1/99":[["I'm afraid there is a problem with…","Receio que haja um problema com…"],["Could I get a refund, please?","Poderia receber um reembolso?"],["I received the wrong item.","Recebi o item errado."],["Could I get a refund?","Poderia receber um reembolso?"]],
      "b1/100":[["I'm sorry about…","Desculpe por…"],["I'll fix it.","Vou resolver isso."],["I will send the correct file.","Vou enviar o arquivo correto."],["I'm sorry for the delay.","Desculpe pelo atraso."],["I'm sorry for being late.","Desculpe pelo atraso."]],
      "b1/101":[["delayed","atrasado"],["cancelled","cancelado"],["missing luggage","bagagem extraviada"],["Where is the help desk?","Onde fica o balcão de atendimento?"],["I have lost my luggage.","Perdi minha bagagem."],["My flight has been delayed.","Meu voo foi atrasado."],["My flight was delayed.","Meu voo atrasou."]],
      "b1/102":[["increase","aumentar"],["decrease","diminuir"],["remain stable","permanecer estável"],["rise","subir"],["fall","cair"],["from…to…","de…a…"],["Prices remained stable.","Os preços permaneceram estáveis."],["Sales increased last month.","As vendas aumentaram no mês passado."],["Sales increased last week.","As vendas aumentaram na semana passada."]],
      "b1/103":[["one advantage","uma vantagem"],["one disadvantage","uma desvantagem"],["on the other hand","por outro lado"],["One disadvantage is the cost.","Uma desvantagem é o custo."],["One advantage is flexibility.","Uma vantagem é a flexibilidade."],["One disadvantage is the price.","Uma desvantagem é o preço."]],
      "b1/104":[["main idea","ideia principal"],["in short","em resumo"],["to sum up","resumindo"],["To sum up, we need more time.","Resumindo, precisamos de mais tempo."],["The main idea is simple.","A ideia principal é simples."],["To sum up, we need a plan.","Resumindo, precisamos de um plano."]],
      "b1/105":[["I aim to…","Tenho como objetivo…"],["My goal is to…","Minha meta é…"],["I plan to practice every day.","Pretendo praticar todos os dias."],["My goal is to improve my English.","Minha meta é melhorar meu inglês."],["My goal is to travel.","Minha meta é viajar."]],
      "b1/106":[["I'm 20.","Tenho 20 anos."],["people are","as pessoas são, estão"],["better","melhor"],["for 3 years","há 3 anos"],["I am 20.","Tenho 20 anos."],["People are nice.","As pessoas são legais."]],
      "b1/107":[["ever","já alguma vez"],["never","nunca"],["since","desde"],["for","por (período de tempo)"],["Zero Conditional","condicional zero"],["First Conditional","primeiro condicional"],["bigger than","maior do que"],["more expensive than","mais caro do que"],["the best","o melhor"],["should","deveria"],["must","deve"],["have to","ter que"],["small talk","conversa leve"]]
    };
    const changePage = (n:number) => {setMapPage(n);setMapZoom(false); if(typeof window!=="undefined") window.scrollTo({top:0,behavior:"auto"});};
    if(mapPage!==null){
      const phrases = phraseIndex[folder+"/"+mapPage] || [];
      return <main className="atlas flex min-h-dvh flex-col !pb-0">
        <header className="sticky top-0 z-10 border-b px-4 py-3" style={{background:"var(--notebook-paper)",borderColor:"var(--notebook-line)"}}>
          <div className="mx-auto flex max-w-[1000px] items-center justify-between gap-3"><h1 className="text-sm font-semibold">{label} · {pageLabel(mapPage)}</h1><button type="button" aria-label="Fechar mapa" onClick={()=>{setMapPage(null);setMapZoom(false);}} className="grid size-10 place-items-center rounded-full" style={{background:"var(--notebook-tile)"}}>✕</button></div>
        </header>
        <div className="mx-auto w-full max-w-[650px] flex-1 space-y-4 px-3 py-4 pb-24">
          <button type="button" onClick={()=>setMapZoom(true)} className="block w-full overflow-hidden rounded-2xl border bg-white p-2" aria-label="Ampliar mapa">
            <div key={asset(mapPage)} className="relative grid min-h-40 place-items-center">
              <p className="px-4 py-12 text-sm" style={{color:"var(--notebook-muted)"}}>Imagem original ainda não disponibilizada.</p>
              <img key={asset(mapPage)} src={asset(mapPage)+".jpg"} fetchPriority="high" decoding="async" alt={pageLabel(mapPage)} className="relative z-[1] w-full rounded-xl object-contain" style={{display:"none"}} onLoad={e=>{e.currentTarget.style.display="block"; const prev=e.currentTarget.previousElementSibling as HTMLElement|null;if(prev)prev.style.display="none";}} onError={e=>{const img=e.currentTarget;if(!img.src.endsWith(".png"))img.src=asset(mapPage)+".png";else img.style.display="none";}}/>
            </div>
          </button>
          <p className="text-center text-xs" style={{color:"var(--notebook-muted)"}}>Toque na imagem para ampliar.</p>
          <section className="space-y-3 rounded-[20px] bg-white p-4" style={{boxShadow:"0 3px 0 var(--notebook-shadow)"}}>
            <h2 className="font-display text-base font-extrabold">Ouvir e praticar{phrases.length?" · "+phrases.length+" frases":""}</h2>
            <div className="flex items-center gap-2 rounded-xl p-3 text-xs" style={{background:"var(--notebook-tile)"}}><LockKeyhole size={16} className="shrink-0"/><span className="flex-1">Ouvir e repetir é do Plano Fluência.</span><button type="button" onClick={openFluency} className="rounded-full px-3 py-2 font-semibold text-white" style={{background:"var(--notebook-green)"}}>Liberar</button></div>
            <div className="flex flex-wrap gap-2"><button type="button" onClick={openFluency} className="rounded-full px-4 py-2 text-xs font-semibold text-white" style={{background:"var(--notebook-green)"}}>▶ Ouvir tudo</button><button type="button" onClick={openFluency} className="rounded-full px-4 py-2 text-xs" style={{background:"var(--notebook-tile)"}}>Devagar</button></div>
            {phrases.length ? <ProgressiveItems key={folder+"/"+mapPage} count={phrases.length} batch={12} className="space-y-2" renderItem={i=>{const [en,pt]=phrases[i];return <div key={i} className="flex items-center gap-2 rounded-xl border p-3" style={{borderColor:"var(--notebook-line)"}}><div className="min-w-0 flex-1"><p lang="en" className="text-sm font-semibold">{en}</p><p className="text-xs" style={{color:"var(--notebook-muted)"}}>{pt}</p></div><button type="button" aria-label="Ouvir frase, Plano Fluência" onClick={openFluency} className="grid size-9 shrink-0 place-items-center rounded-full border"><Volume2 size={15}/></button><button type="button" aria-label="Repetir frase, Plano Fluência" onClick={openFluency} className="grid size-9 shrink-0 place-items-center rounded-full border"><Mic size={15}/></button></div>;}}/>:<p className="text-sm" style={{color:"var(--notebook-muted)"}}>As frases desta página ainda não foram cadastradas.</p>}
          </section>
        </div>
        <footer className="fixed inset-x-0 bottom-0 z-10 border-t p-2" style={{background:"var(--notebook-paper)",borderColor:"var(--notebook-line)",paddingBottom:"max(8px,env(safe-area-inset-bottom))"}}><div className="flex gap-2"><button type="button" disabled={mapPage<=1} onClick={()=>changePage(mapPage-1)} className="min-h-11 flex-1 rounded-full border bg-white text-sm font-semibold disabled:opacity-40">← Anterior</button><button type="button" disabled={mapPage>=count} onClick={()=>changePage(mapPage+1)} className="min-h-11 flex-1 rounded-full text-sm font-semibold text-white disabled:opacity-40" style={{background:"var(--notebook-green)"}}>Próximo →</button></div></footer>
        <Dialog.Root open={mapZoom} onOpenChange={setMapZoom}><Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-40 bg-black/70"/><Dialog.Content className="fixed inset-2 z-50 flex flex-col overflow-hidden rounded-xl bg-white p-3"><div className="flex items-center justify-between gap-2 pb-2"><Dialog.Title className="text-sm font-semibold">{pageLabel(mapPage)}</Dialog.Title><Dialog.Close className="grid size-10 place-items-center rounded-full border" aria-label="Fechar ampliação">✕</Dialog.Close></div><Dialog.Description className="sr-only">Imagem em resolução original.</Dialog.Description><div key={asset(mapPage)} className="flex-1 overflow-auto"><p className="text-center text-sm" style={{color:"var(--notebook-muted)"}}>A imagem será exibida aqui após o envio do arquivo original.</p><img key={asset(mapPage)} src={asset(mapPage)+".jpg"} alt={pageLabel(mapPage)} style={{display:"none",maxWidth:"none",width:"auto",height:"auto",minWidth:"100%"}} onLoad={e=>{e.currentTarget.style.display="block";const p=e.currentTarget.previousElementSibling as HTMLElement|null;if(p)p.style.display="none";}} onError={e=>{const img=e.currentTarget;if(!img.src.endsWith(".png"))img.src=asset(mapPage)+".png";else img.style.display="none";}}/></div></Dialog.Content></Dialog.Portal></Dialog.Root>
        {fluencyModal}
      </main>;
    }
    return <main className="atlas min-h-dvh">
      <header className="text-white shadow-sm" style={{background:"linear-gradient(180deg,var(--notebook-green),var(--notebook-green-dark))"}}>
        <div className="mx-auto flex max-w-[790px] items-center gap-3 px-4 py-3">
          <button type="button" aria-label="Voltar" onClick={()=>{filter("");setMapPage(null);navigate("");}} className="grid size-10 shrink-0 place-items-center rounded-full border border-white/30"><ArrowLeft size={18}/></button>
          <div className="min-w-0 flex-1"><h1 className="font-display text-lg font-extrabold">360 Mapas Falados</h1><p className="text-xs" style={{color:"var(--notebook-gold)"}}>Os mapas do kit com áudio · Plano Fluência</p></div>
          <button type="button" aria-label={muted?"Ativar som":"Silenciar som"} onClick={()=>setMuted(!muted)} className="grid size-10 place-items-center rounded-full border border-white/30">{muted?<VolumeX size={18}/>:<Volume2 size={18}/>}</button>
        </div>
      </header>
      <div className="mx-auto max-w-[790px] space-y-4 px-4 py-5">
        <p className="text-sm" style={{color:"var(--notebook-muted)"}}>Explore os materiais do A1 ao C2 e os bônus do Mapa do Inglês.</p>
        <button type="button" onClick={openFluency} className="flex w-full items-center gap-3 rounded-[20px] bg-white p-4 text-left shadow-sm" style={{boxShadow:"0 3px 0 var(--notebook-shadow)"}}><LockKeyhole size={22}/><span><strong className="block text-sm">O áudio é do Plano Fluência</strong><span className="text-xs" style={{color:"var(--notebook-muted)"}}>Conheça os recursos de áudio e prática.</span></span></button>
        <div><p className="mb-2 text-xs uppercase tracking-wide">Níveis</p><div className="flex flex-wrap gap-2">{levels.map(item=>chip(item[0]))}</div></div>
        <div><p className="mb-2 text-xs uppercase tracking-wide">Bônus</p><div className="flex gap-2 overflow-x-auto pb-2">{bonuses.map(item=>chip(item[0]))}</div></div>
        <h2 className="font-display text-xl font-extrabold">{label}</h2>
        <div className="rounded-xl border border-dashed p-3 text-sm" style={{background:"var(--notebook-tile)",borderColor:"var(--notebook-shadow)"}}>{count} páginas · deslize para carregar mais mapas.</div>
        <ProgressiveItems key={folder} count={count} batch={12} className={bonus?"grid grid-cols-2 gap-3 sm:grid-cols-4":"grid grid-cols-2 gap-3 sm:grid-cols-3"} renderItem={i=><button type="button" key={folder+i} onClick={()=>changePage(i+1)} className="overflow-hidden rounded-2xl bg-white text-left focus-visible:ring-2" style={{boxShadow:"0 3px 0 var(--notebook-shadow)"}}><div className="relative grid place-items-center" style={{aspectRatio:bonus?"3/4":"4/3",background:"var(--notebook-tile)",color:"var(--notebook-muted)"}}><BookOpen size={27}/><img loading={i<4?"eager":"lazy"} decoding="async" src={asset(i+1)+"-thumb.webp"} alt={pageLabel(i+1)} className="absolute inset-0 h-full w-full object-contain bg-white" style={{visibility:"hidden"}} onLoad={e=>{e.currentTarget.style.visibility="visible";}} onError={e=>{e.currentTarget.style.visibility="hidden";}}/></div><div className="flex items-center justify-between gap-1 px-3 py-2 text-xs"><span>{pageLabel(i+1)}</span><Volume2 size={12}/></div></button>}/>
      </div>
      {fluencyModal}
    </main>;
  }
  if (chatActive) {
    const greetings = [
      "Oi! Que bom te ver por aqui. Bora praticar um pouco?",
      answers[0]==="Estou começando" ? "Como você está começando, vou traduzir tudo e usar frases bem curtas." :
        answers[0]==="Entendo, mas não falo" ? "Vamos praticar frases simples para você ganhar confiança na hora de falar." :
        "Vou adaptar as perguntas ao seu nível e ajudar você a falar com mais naturalidade.",
      answers[1]==="Trabalho" ? "Vou puxar os exemplos para reunião, e-mail e conversa de trabalho." :
        answers[1]==="Viagem" || answers[1]==="Morar fora" ? "Vamos usar situações de viagem e do dia a dia para praticar." :
        "Vou usar exemplos ligados ao seu objetivo de estudo.",
      "Por onde você quer começar?"
    ];
    const suggestions = ["Presente simples: sua rotina","Falando da família","Can e can't: o que você consegue","Se apresentar em inglês"];
    const revealing = replyVisible<replyParts.length;
    const typing = introVisible<4 || pending || revealing;
    const bubble = (content:string, user:boolean, key:string) => <div key={key} className={`w-fit max-w-[90%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-[14px] leading-relaxed shadow-sm ${user?"self-end rounded-br-sm":"self-start rounded-bl-sm"}`} style={{background:user?"var(--notebook-green)":"var(--notebook-white)",color:user?"var(--notebook-white)":"var(--notebook-ink)",overflowWrap:"anywhere"}}>{content}</div>;
    return <main className="atlas teacher-chat flex h-dvh min-h-0 flex-col overflow-hidden !pb-0">
      <header className="shrink-0 text-white shadow-md" style={{background:"linear-gradient(180deg,var(--notebook-green),var(--notebook-green-dark))"}}>
        <div className="mx-auto flex min-h-14 max-w-[900px] items-center gap-2 px-3 py-2">
          <button type="button" aria-label="Voltar ao início" onClick={()=>navigate("")} className="grid size-10 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10"><ArrowLeft size={18}/></button>
          <div className="min-w-0 flex-1"><h1 className="font-display text-base font-extrabold leading-tight">Alex, seu professor</h1><p className="text-[10px] leading-tight sm:text-xs" style={{color:"var(--notebook-gold)"}}>Explica em português, corrige com jeito</p></div>
          <button type="button" disabled={pending} onClick={()=>{answer([]);resetChat();}} className="shrink-0 rounded-full bg-white px-3 py-2 text-[11px] font-semibold" style={{color:"var(--notebook-ink)"}}>Editar meu perfil</button>
          <button type="button" aria-label="Nova conversa" disabled={pending} onClick={resetChat} className="grid size-10 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10"><RotateCcw size={16}/></button>
        </div>
      </header>
      <div ref={chatScroll} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="mx-auto flex max-w-[900px] flex-col gap-2.5 px-4 py-4" aria-live="polite">
          {greetings.slice(0,introVisible).map((message,i)=>bubble(message,false,"intro"+i))}
          {introVisible===4 && messages.length===0 && !pending && <div className="flex flex-wrap gap-2">{suggestions.map(topic=><button key={topic} type="button" onClick={()=>void send(topic)} className="rounded-full px-3 py-2 text-left text-xs font-semibold" style={{background:"var(--notebook-tile)",color:"var(--notebook-green-dark)"}}>{topic}</button>)}</div>}
          {messages.flatMap((message,i)=>message.role==="user"?[bubble(message.content,true,"user"+i)]:splitReply(message.content).slice(0,i===messages.length-1?replyVisible:undefined).map((part,j)=>bubble(part,false,"reply"+i+"-"+j)))}
          {pendingText && bubble(pendingText,true,"pending-user")}
          {typing && <div role="status" aria-label="Alex está digitando" className="flex w-fit items-center gap-1.5 self-start rounded-2xl bg-white px-4 py-4 shadow-sm">{[0,1,2].map(i=><span key={i} className="size-2 rounded-full motion-safe:animate-bounce" style={{background:"var(--notebook-muted)",animationDelay:i*150+"ms"}}/>)}</div>}
          {error && <p role="alert" className="rounded-xl border bg-white p-3 text-xs">{error}</p>}
        </div>
      </div>
      <footer className="shrink-0 border-t" style={{borderColor:"var(--notebook-line)",background:"var(--notebook-paper)",paddingBottom:"env(safe-area-inset-bottom)"}}>
        <div className="mx-auto max-w-[900px] px-3 py-2">
          {chatMenu && <div className="mb-2 space-y-2 rounded-xl bg-white p-3 text-xs"><label className="block">Chave de acesso do aluno<input type="password" className="mt-1 block w-full rounded-lg border p-2 text-base" value={access} onChange={e=>setAccess(e.target.value)}/></label><p>A OpenAI processa sua mensagem e suas preferências de estudo para responder.</p><div className="flex flex-wrap gap-2"><button type="button" onClick={()=>setChatMenu(false)} className="rounded-lg border px-3 py-2">Concluir</button><button type="button" onClick={()=>{setChatMenu(false);showLesson(true);}} className="rounded-lg border px-3 py-2">Aula guiada</button></div></div>}
          <button type="button" onClick={openFluency} className="mb-2 rounded-full px-3 py-1.5 text-[11px]" style={{background:"var(--notebook-tile)",color:"var(--notebook-green-dark)"}}>🎙 Converse por voz · 🔒 Plano Fluência</button>
          <form className="flex items-end gap-2" onSubmit={e=>{e.preventDefault();void send();}}>
            <button type="button" aria-label="Opções e chave de acesso" aria-expanded={chatMenu} onClick={()=>setChatMenu(v=>!v)} className="grid size-10 shrink-0 place-items-center rounded-full" style={{background:"var(--notebook-tile)"}}><Plus size={18}/></button>
            <textarea rows={1} aria-label="Mensagem" placeholder="Escreva em inglês ou em português..." maxLength={5000} disabled={pending} value={draft} onChange={e=>write(e.target.value)} className="min-h-11 min-w-0 flex-1 resize-none rounded-[24px] border bg-white px-4 py-3 text-base leading-tight" />
            <button type="button" aria-label="Conversa por voz, Plano Fluência" onClick={openFluency} className="relative grid size-10 shrink-0 place-items-center"><Mic size={19}/><LockKeyhole size={10} className="absolute right-0 top-0"/></button>
            <button type="submit" aria-label="Enviar mensagem" disabled={pending || revealing || !draft.trim()} className="grid size-11 shrink-0 place-items-center rounded-full text-white" style={{background:"var(--notebook-green)"}}><ArrowRight size={20}/></button>
          </form>
        </div>
      </footer>
      {fluencyModal}
    </main>;
  }
  return <main className="atlas">
    <header className="notebook-header">
      <div className="notebook-binding" aria-hidden="true">{Array.from({length:80},(_,i)=><span key={i}/>)}</div>
      <div className="notebook-header-inner">
        <div className="notebook-top">
          <button className="notebook-brand" onClick={()=>navigate("")} aria-label="Mapa do Inglês, início">
            <span className="notebook-logo"><GraduationCap size={23}/></span>
            <span><strong>Professor com IA</strong><small>Mapa do Inglês</small></span>
          </button>
          <div className="notebook-actions">
            <button type="button" aria-label={muted?"Ativar som":"Silenciar som"} aria-pressed={muted} onClick={()=>{if (!muted && typeof speechSynthesis!=="undefined") speechSynthesis.cancel();setMuted(!muted);}}>{muted?<VolumeX size={18}/>:<Volume2 size={18}/>}</button>
            <button type="button" aria-label={section?"Voltar ao início":"Guia de uso"} onClick={()=>navigate(section?"":"Guia de Uso")}>{section?<ArrowLeft size={18}/>:<CircleHelp size={18}/>}</button>
          </div>
        </div>
        <h1>{section || "Olá!"}</h1>
        <p>{section?"Seu espaço de estudos · Mapa do Inglês":"Seu professor está pronto. Vamos começar?"}</p>
      </div>
    </header>
    {!section && <div className="notebook-home">
      <div className="notebook-grid">{sections.map(({title,detail,icon:Icon,premium})=>
        <button type="button" className="notebook-card" key={title} onClick={()=>{if(title==="O Professor")showLesson(false);if(title==="360 Mapas Falados"){filter("");setMapPage(null);}navigate(title);}}>
          <span className="notebook-icon"><Icon size={21} strokeWidth={1.9}/></span>
          <strong>{title}</strong>
          {premium && <span className="notebook-plan"><LockKeyhole size={11}/> Plano Fluência</span>}
          <span className="notebook-description">{detail}</span>
        </button>)}</div>
      <div className="notebook-progress">
        <span className="notebook-check"><Check size={17}/></span>
        <p>{answers.length===0?"Você ainda não falou com o professor. Na primeira vez ele faz 4 perguntas rápidas.":answers.length<4?"Seu perfil de estudo está em andamento. Continue as perguntas com o professor.":step===3?"Apresentações concluídas. Continue praticando com o professor!":`Seu perfil está pronto. Apresentações: ${step} de 3 exercícios concluídos.`}</p>
      </div>
      <section className="notebook-backup">
        <strong>Seu progresso fica salvo neste aparelho</strong>
        <p>Se for trocar de celular ou limpar o navegador, baixe um backup do perfil e dos exercícios antes.</p>
        <div className="notebook-backup-actions">
          <button type="button" onClick={downloadBackup}>Baixar backup</button>
          <button type="button" onClick={()=>backupInput.current?.click()}>Restaurar backup</button>
          <input ref={backupInput} type="file" accept=".json,application/json" hidden onChange={e=>{const file=e.currentTarget.files?.[0];if(file)void restoreBackup(file);}}/>
        </div>
        {backupNotice && <p role="status">{backupNotice}</p>}
      </section>
    </div>}
    {section && <div className="notebook-content">
    {premium && <section className="space-y-4 rounded-2xl border p-6"><LockKeyhole/><h2 className="text-xl font-bold">Plano Fluência</h2><p>Inclui conversa por voz e as duas bibliotecas de mapas falados. A ativação de compras ainda está em preparação.</p></section>}
    {section === "O Professor" && <section className="space-y-4">{question ? <>
      <p className="atlas-kicker">Seu perfil · {answers.length + 1} de 4</p><progress aria-label="Perfil" value={answers.length+1} max={4}/><h2 className="text-2xl font-semibold">{question[0]}</h2>
      <div className="flex flex-wrap gap-3">{question.slice(1).map(choice => <button className={button} key={choice} onClick={() => answer([...answers, choice])}>{choice}</button>)}</div>
      {answers.length > 0 && <button className={button} onClick={() => answer(answers.slice(0,-1))}>Anterior</button>}
    </> : <><p>{answers.join(" · ")}</p><button className={button} onClick={() => answer([])}>Editar perfil</button>
      <div className="flex flex-wrap gap-2"><button className={button} aria-pressed={lesson} onClick={()=>showLesson(true)}>Aula guiada</button><button className={button} aria-pressed={!lesson} onClick={()=>showLesson(false)}>Perguntar à IA</button></div>{lesson ? <div className="atlas-work"><small>APRESENTAÇÕES · A1</small>{step<3 ? <><h2>{exercises[step].text}</h2><p>Exemplo · {exercises[step].example}</p><form onSubmit={e=>{e.preventDefault();checkPractice()}}><label>Sua resposta em inglês<input autoComplete="off" value={attempt} onChange={e=>setAttempt(e.target.value)}/></label><button disabled={!attempt.trim()}>Conferir resposta</button></form><p role="status">{hint || "Exercício "+(step+1)+" de 3"}</p></> : <><h2>Apresentação concluída</h2><p>Você praticou nome, origem e preferências.</p><button className={button} onClick={()=>{setStep(0);setHint("");}}>Praticar novamente</button></>}</div> : <><label className="block">Chave de acesso do aluno<input type="password" className={button} value={access} onChange={e=>setAccess(e.target.value)} /></label><div aria-live="polite">{messages.map((message,i)=><p key={i} className="my-3 whitespace-pre-wrap"><b>{message.role==="user"?"Você":"Professor"}</b> · {message.content}</p>)}</div><label className="block">Sua pergunta<textarea maxLength={5000} disabled={pending} className="mt-2 block w-full rounded-xl border p-4" value={draft} onChange={e => write(e.target.value)}/></label>
      <p className="text-sm">A OpenAI processa sua mensagem e suas preferências de estudo para responder.</p><button className={button} disabled={pending || !draft.trim()} onClick={()=>void send()}>{pending?"Respondendo…":"Enviar mensagem"}</button><p role="status">{error}</p>
      <button className={button} onClick={openFluency}>🔒 Conversar por voz</button></>}</>}</section>}
    {section === "Treino de Fala" && <section className="space-y-5 rounded-2xl border p-6"><p>Expressão {card+1} de {cards.length}</p>
      <h2 className="text-3xl font-semibold" lang="en">{cards[card][0]}</h2><p>{cards[card][1]}</p>
      <div className="flex flex-wrap gap-2">{[[1,"Ouvir"],[0.7,"Ouvir devagar"]].map(([rate,label]) => <button key={label} className={button} onClick={() => listen(Number(rate))}>{label}</button>)}</div>
      <div className="flex gap-3"><button className={button} disabled={!card} onClick={() => selectCard(card-1)}>Anterior</button><button className={button} disabled={card===cards.length-1} onClick={() => selectCard(card+1)}>Próxima</button></div><p role="status">{notice}</p></section>}
    {section === "200 Comandos" && <section className="space-y-4"><div className="flex flex-wrap gap-3"><input aria-label="Buscar comando" placeholder="Buscar comando" className={button} value={query} onChange={e => search(e.target.value)}/>
      <select className={button} aria-label="Categoria" value={category} onChange={e => filter(e.target.value)}><option value="">Todas as categorias</option>{prompts.map(([name]) => <option key={name}>{name}</option>)}</select></div>
      <div className="grid gap-3 sm:grid-cols-2">{prompts.filter(([name]) => !category || name===category).flatMap(([name, prompt]) => topics.map(topic => ({name, text:prompt+" "+topic+"."}))).filter(item => item.text.toLocaleLowerCase().includes(query.toLocaleLowerCase())).map(item => <button key={item.text} className={button} onClick={() => {write(item.text);showLesson(false);navigate("O Professor")}}><small className="block text-primary">{item.name}</small>{item.text}</button>)}</div></section>}
    {section === "Guia de Uso" && <ol className="list-decimal space-y-4 pl-6"><li>Escolha um mapa do seu material e leia os exemplos por dois minutos.</li><li>Use o questionário do professor para definir seu objetivo.</li><li>Escolha um comando para preparar sua pergunta sobre o tema.</li><li>No Treino de Fala, ouça uma expressão e repita em voz alta. Use a velocidade lenta quando precisar.</li><li>Reserve oito minutos para praticar e anote uma expressão para revisar amanhã.</li></ol>}
    </div>}
    {fluencyModal}
  </main>;
}
