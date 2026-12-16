import { useLanguage } from "../lib/locale";
import VoiceSettings from "./VoiceSettings";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Search, Zap, Check } from "lucide-react";
import { spanishCommands } from "../lib/commands-es";
import { commandCategories as portugueseCommands } from "../lib/command-catalog";

const portugueseShortcuts = [
  ["Dica","No meio de um exercício: uma pista da resposta.","Dica: me dê uma pista para o exercício atual, sem revelar a resposta."],
  ["Não entendi","Ele explica de um jeito mais simples.","Não entendi. Explique de um jeito mais simples, com exemplos e tradução."],
  ["Mais fácil","Frases mais curtas, com tradução.","Mais fácil: use frases mais curtas, vocabulário simples e tradução."],
  ["Explica de novo","Repete a explicação da lição.","Explica de novo a lição atual, usando outro exemplo."],
  ["Continuar de onde parei","Volta para a lição que ficou no meio.","Continuar de onde parei. Retome a última atividade desta conversa ou me pergunte onde parei se não souber."],
  ["Sair","Fecha a lição ou o quiz que está aberto.","Sair: encerre a lição ou quiz atual e aguarde meu próximo pedido."],
  ["Menu","Mostra as opções de novo.","Menu: mostre as opções de estudo disponíveis novamente."],
  ["Por hoje é só","Fecha o dia com um resumo e a tarefa de amanhã.","Por hoje é só. Resuma o que praticamos nesta conversa e sugira uma tarefa curta para amanhã."]
] as const;
const norm=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const green="var(--notebook-green)",dark="var(--notebook-green-dark)",mutedColor="var(--notebook-muted)",tile="var(--notebook-tile)";
const shadow="0 4px 0 var(--notebook-shadow),0 7px 16px oklch(0.31 0.03 160 / .08)";
const outline="0 3px 0 var(--notebook-shadow)";
const spanishShortcuts = [
  ["Pista","Recibe una pista sin ver la respuesta.","Dame una pista sin revelar la respuesta."],
  ["No entendí","Pide una explicación sencilla.","Explícalo de forma más sencilla con ejemplos y traducción."],
  ["Más fácil","Frases cortas con traducción.","Usa frases cortas, vocabulario sencillo y traducción."],
  ["Explícalo de nuevo","Repite la lección con otro ejemplo.","Repite esta lección con otro ejemplo."],
  ["Continuar","Retoma tu última actividad.","Retoma mi última actividad o pregúntame dónde me quedé."],
  ["Salir","Cierra la actividad actual.","Termina esta actividad y espera mi próxima solicitud."],
  ["Menú","Muestra las opciones disponibles.","Muéstrame las opciones de estudio."],
  ["Por hoy terminamos","Resumen y tarea para mañana.","Resume lo que practicamos y sugiere una tarea corta para mañana."],
] as const;
const buildEntries=(commandCategories: typeof portugueseCommands)=>commandCategories.flatMap((c,i)=>c.commands.map((command,j)=>({id:i*20+j,category:c.name,icon:c.icon,command,group:i})));
function PromptText({value}:{value:string}){return <>{value.split(/(\[[^\]]+\])/g).map((part,i)=>part.startsWith("[")?<strong key={i} style={{color:green}}>{part}</strong>:<span key={i}>{part}</span>)}</>;}
export default function CommandsPage({onBack,onUse}:{onBack:()=>void;onUse:(value:string)=>void}){
  const {es, t} = useLanguage();
  const commandCategories = es ? spanishCommands : portugueseCommands;
  const entries = buildEntries(commandCategories);
  const shortcuts = es ? spanishShortcuts : portugueseShortcuts;
  const [selected,setSelected]=useState(-1);
  const [query,setQuery]=useState("");
  const [limit,setLimit]=useState(12);
  const [copied,setCopied]=useState<number|null>(null);
  const [notice,setNotice]=useState("");
  const more=useRef<HTMLButtonElement>(null);
  const copyTimer=useRef<number|null>(null);
  const q=norm(query);
  const filtered=entries.filter(e=>(selected===-1||e.group===selected)&&(!q||norm(e.command+" "+e.category).includes(q)));
  const showShortcuts=selected===-1&&!q;
  const visible=Math.min(limit,filtered.length);
  useEffect(()=>{
    if(visible>=filtered.length||!more.current||typeof IntersectionObserver==="undefined")return;
    const io=new IntersectionObserver(v=>{if(v.some(x=>x.isIntersecting))setLimit(n=>n+12);},{rootMargin:"160px 0px"});
    io.observe(more.current);return()=>io.disconnect();
  },[visible,filtered.length]);
  useEffect(()=>()=>{if(copyTimer.current!==null)window.clearTimeout(copyTimer.current);},[]);
  function choose(n:number){setSelected(n);setLimit(12);setCopied(null);setNotice("");}
  async function copy(id:number,value:string){
    setNotice("");
    const text=value.replace(/\[([^\]]+)\]/g,"$1");
    try {
      if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(text);
      else {const field=document.createElement("textarea");field.value=text;field.style.position="fixed";field.style.opacity="0";document.body.appendChild(field);field.select();let ok=false;try{ok=document.execCommand("copy");}finally{field.remove();}if(!ok)throw Error("copy");}
      setCopied(id);setNotice("Comando copiado.");
      if(copyTimer.current!==null)window.clearTimeout(copyTimer.current);
      copyTimer.current=window.setTimeout(()=>{setCopied(null);setNotice("");},2200);
    } catch {setNotice(t("Não foi possível copiar automaticamente. Selecione o texto do comando ou use o botão Usar no chat."));}
  }
  return <main className="atlas min-h-dvh">
    <header className="sticky top-0 z-30 text-white shadow-sm" style={{background:"linear-gradient(180deg,"+green+","+dark+")"}}>
      <div className="mx-auto flex max-w-[800px] items-center gap-3 px-4 py-3">
        <button type="button" aria-label={t("Voltar ao início")} onClick={onBack} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10"><ArrowLeft size={18}/></button>
        <div className="min-w-0 flex-1"><h1 className="font-display text-lg font-extrabold leading-tight">200 Comandos</h1><p className="text-xs" style={{color:"var(--notebook-gold)"}}>{t("Toque em Usar e o pedido vai pronto pro chat.")}</p></div>
        <VoiceSettings className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10"/>
      </div>
    </header>
    <div className="border-b" style={{borderColor:"var(--notebook-line)"}}>
      <div className="mx-auto max-w-[800px] px-4 pb-3 pt-3">
        <div className="flex items-center gap-2 rounded-full border bg-white px-4 py-3" style={{borderColor:"var(--notebook-shadow)"}}><Search size={18} className="shrink-0" style={{color:mutedColor}}/><input type="search" aria-label="Buscar comando" placeholder={t("Buscar: viagem, passado, entrevista...")} value={query} onChange={e=>{setQuery(e.target.value);setLimit(12);setCopied(null);setNotice("");}} className="min-w-0 flex-1 bg-transparent text-sm outline-none"/></div>
        <nav aria-label={t("Categorias dos comandos")} className="mt-3 flex gap-2 overflow-x-auto overscroll-x-contain pb-2" style={{scrollbarWidth:"auto",scrollbarColor:"var(--notebook-shadow) transparent"}}>
          {[{name:"Todos",icon:""},...commandCategories].map((c,i)=><button key={c.name} type="button" aria-pressed={selected===i-1} onClick={()=>choose(i-1)} className="shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold sm:text-sm" style={{background:selected===i-1?green:"white",color:selected===i-1?"white":dark}}>{c.icon&&<span aria-hidden="true">{c.icon} </span>}{c.name}</button>)}
        </nav>
      </div>
    </div>
    <div className="mx-auto max-w-[800px] space-y-4 px-4 pb-6 pt-4">
      {showShortcuts&&<section className="rounded-[24px] bg-white p-4 sm:p-5" style={{boxShadow:shadow}}>
        <h2 className="flex items-center gap-2 font-display text-lg font-extrabold"><Zap size={19} fill="var(--notebook-gold)" style={{color:"var(--notebook-green)"}}/>{t("Atalhos do chat")}</h2>
        <p className="mb-3 mt-1 text-xs sm:text-sm" style={{color:mutedColor}}>{t("Escreva a qualquer momento da conversa. Toque para usar.")}</p>
        <div className="grid grid-cols-2 gap-2">{shortcuts.map(([label,desc,prompt])=><button key={label} type="button" onClick={()=>onUse(prompt)} className="min-w-0 rounded-[16px] p-3 text-left focus-visible:ring-2" style={{background:tile}}><strong className="block text-[13px] leading-snug" style={{color:green}}>{label}</strong><span className="mt-1 block text-[11px] leading-snug sm:text-xs" style={{color:mutedColor}}>{desc}</span></button>)}</div>
      </section>}
      <p className="pt-1 text-sm" style={{color:mutedColor}}>{filtered.length} {filtered.length===1?"comando":"comandos"}{selected!==-1?t(" em ")+commandCategories[selected]!.name:""}.</p>
      {filtered.length===0&&<section className="rounded-2xl bg-white p-5 text-sm">{t("Nenhum comando encontrado. Tente outra palavra ou selecione Todos.")}</section>}
      <div className="space-y-3">{filtered.slice(0,visible).map(e=><article key={e.id} className="rounded-[22px] bg-white p-4 sm:p-5" style={{boxShadow:shadow}}>
        <p className="mb-2 text-[11px] font-bold uppercase tracking-wide" style={{color:green}}><span aria-hidden="true">{e.icon}</span> {e.category}</p>
        <p className="break-words text-sm leading-relaxed sm:text-base"><PromptText value={e.command}/></p>
        <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
          <button type="button" onClick={()=>void copy(e.id,e.command)} className="flex min-h-10 items-center gap-1 rounded-full border px-4 py-2 text-xs font-semibold sm:text-sm" style={{boxShadow:outline}}>{copied===e.id?<><Check size={14}/> Copiado</>:"Copiar"}</button>
          <button type="button" onClick={()=>onUse(e.command.replace(/\[([^\]]+)\]/g,"$1"))} className="flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-white sm:text-sm" style={{background:"linear-gradient(180deg,"+green+","+dark+")",boxShadow:"0 3px 0 "+dark}}>{t("Usar no chat")} <ArrowRight size={15}/></button>
        </div>
      </article>)}</div>
      <p className="sr-only" role="status">{t(notice)}</p>
      {notice&&copied===null&&<p className="text-xs" role="alert">{t(notice)}</p>}
      {visible<filtered.length&&<button ref={more} type="button" onClick={()=>setLimit(n=>n+12)} className="w-full rounded-xl border bg-white py-3 text-xs font-semibold" style={{color:green}}>{t("Carregar mais ·")} {visible} de {filtered.length}</button>}
    </div>
  </main>;
}

