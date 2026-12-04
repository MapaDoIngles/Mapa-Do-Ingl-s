import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Mic, Volume2, VolumeX } from "lucide-react";
import { speechCategories } from "../lib/speech-practice";

type RecognitionResult = { results: ArrayLike<ArrayLike<{ transcript: string }>> };
type Recognizer = { lang: string; continuous: boolean; interimResults: boolean; maxAlternatives: number; onresult: ((e: RecognitionResult)=>void)|null; onerror: ((e:{error:string})=>void)|null; onend: (()=>void)|null; start:()=>void; abort:()=>void; stop:()=>void };
type SpeechWindow = Window & { SpeechRecognition?: new()=>Recognizer; webkitSpeechRecognition?: new()=>Recognizer };

function cancelAudio() { try { if (typeof window !== "undefined") window.speechSynthesis?.cancel(); } catch { /* Audio must never block navigation. */ } }
const normalize = (value:string) => value.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]/g," ").replace(/\s+/g," ").trim();
const green = "var(--notebook-green)";
const dark = "var(--notebook-green-dark)";
const mutedColor = "var(--notebook-muted)";
const raised = "0 3px 0 var(--notebook-shadow)";
const smallButton = "flex min-h-11 items-center justify-center gap-1.5 rounded-full border px-3 py-2.5 text-sm font-semibold focus-visible:ring-2";
const solidButton = "flex min-h-11 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold text-white focus-visible:ring-2";

export default function SpeechPractice({onBack,muted,onMute}:{onBack:()=>void;muted:boolean;onMute:()=>void}) {
 const [topic,setTopic] = useState(0);
 const [mode,setMode] = useState<"phrases"|"words">("phrases");
 const [position,setPosition] = useState(0);
 const [notice,setNotice] = useState("");
 const [heard,setHeard] = useState("");
 const [match,setMatch] = useState<boolean|null>(null);
 const [recording,setRecording] = useState(false);
 const active = useRef<Recognizer|null>(null);
 const category = speechCategories[topic]!;
 const entries = category[mode];
 const index = Math.min(position,entries.length-1);
 const entry = entries[index]!;
 const en = entry[0], pt = entry[1], pronunciation = mode==="words" ? entry[2] : undefined;
 function stopRecognition() {
   const current=active.current;active.current=null;
   if(current){current.onresult=null;current.onerror=null;current.onend=null;try{current.abort();}catch{/* already ended */}}
   setRecording(false);
 }
 useEffect(()=>()=>{cancelAudio();const current=active.current;active.current=null;if(current){current.onresult=null;current.onerror=null;current.onend=null;try{current.abort();}catch{/* already ended */}}},[]);
 function clearExercise(){cancelAudio();stopRecognition();setNotice("");setHeard("");setMatch(null);}
 function move(next:number){clearExercise();setPosition(Math.max(0,Math.min(entries.length-1,next)));}
 function listen(rate:number) {
   stopRecognition();setNotice("");
   if(muted){setNotice("Ative o som no cabeçalho para ouvir.");return;}
   try {
     if(!window.speechSynthesis || typeof SpeechSynthesisUtterance==="undefined"){setNotice("O áudio não está disponível neste navegador.");return;}
     cancelAudio();
     const u=new SpeechSynthesisUtterance(en);u.lang="en-US";u.rate=rate;
     const voice=window.speechSynthesis.getVoices().find(v=>v.lang.toLowerCase()==="en-us");
     if(voice)u.voice=voice;
     u.onerror=e=>{if(e.error!=="canceled"&&e.error!=="interrupted")setNotice("Não foi possível reproduzir o áudio. Confira a voz de inglês do aparelho.");};
     window.speechSynthesis.speak(u);
   }catch{setNotice("O áudio não está disponível neste navegador.");}
 }
 function speak(){
   if(recording){try{active.current?.stop();}catch{stopRecognition();}return;}
   cancelAudio();setNotice("");setHeard("");setMatch(null);
   const w=window as SpeechWindow;
   const Ctor=w.SpeechRecognition||w.webkitSpeechRecognition;
   if(!Ctor){setNotice("Reconhecimento de voz indisponível neste navegador. Experimente o Chrome ou Edge. Você ainda pode ouvir e repetir.");return;}
   try{
     const rec=new Ctor();rec.lang="en-US";rec.continuous=false;rec.interimResults=false;rec.maxAlternatives=3;active.current=rec;
     rec.onresult=e=>{
       if(active.current!==rec)return;
       const options=Array.from(e.results[0]??[]).map(x=>x.transcript);
       const correct=options.find(v=>normalize(v)===normalize(en));
       setHeard(correct??options[0]??"");setMatch(Boolean(correct));
       setNotice(correct?"O navegador reconheceu o texto esperado!":"Ouça novamente e tente repetir. A transcrição pode variar conforme o reconhecimento do navegador.");
     };
     rec.onerror=e=>{if(active.current!==rec)return;setRecording(false);setNotice(e.error==="not-allowed"||e.error==="service-not-allowed"?"Autorize o microfone no navegador para conferir sua fala.":e.error==="no-speech"?"Não detectamos fala. Tente novamente.":"Não foi possível reconhecer a fala. Tente novamente ou use outro navegador.");};
     rec.onend=()=>{if(active.current===rec){active.current=null;setRecording(false);}};
     setRecording(true);rec.start();
   }catch{stopRecognition();setNotice("Não foi possível iniciar o microfone. Confira as permissões.");}
 }
 return <main className="atlas min-h-dvh">
  <header className="sticky top-0 z-20 text-white shadow-sm" style={{background:"linear-gradient(180deg,var(--notebook-green),var(--notebook-green-dark))"}}>
   <div className="mx-auto flex max-w-[790px] items-center gap-3 px-4 py-3">
    <button type="button" aria-label="Voltar" onClick={()=>{clearExercise();onBack();}} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10"><ArrowLeft size={18}/></button>
    <div className="min-w-0 flex-1"><h1 className="font-display text-lg font-extrabold leading-tight">Treino de Fala</h1><p className="text-xs" style={{color:"var(--notebook-gold)"}}>Ouça, repita e confira.</p></div>
    <button type="button" aria-label={muted?"Ativar som":"Silenciar som"} aria-pressed={muted} onClick={()=>{cancelAudio();onMute();}} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10">{muted?<VolumeX size={18}/>:<Volume2 size={18}/>}</button>
   </div>
  </header>
  <div className="mx-auto w-full max-w-[690px] px-4 py-4 sm:px-5">
   <p className="mb-4 text-sm leading-relaxed" style={{color:mutedColor}}>Toque em <strong>Ouvir</strong>, repita em voz alta e toque em <strong>Falar</strong> para conferir.</p>
   <nav aria-label="Categorias de treino" className="flex min-w-0 gap-2 overflow-x-auto overscroll-x-contain pb-3" style={{scrollbarWidth:"auto",scrollbarColor:"var(--notebook-shadow) transparent"}}>
    {speechCategories.map((cat,i)=><button key={cat.name} type="button" aria-pressed={topic===i} onClick={()=>{clearExercise();setTopic(i);setPosition(0);}} className="shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold sm:text-sm" style={{background:topic===i?green:"var(--notebook-tile)",color:topic===i?"white":dark}}><span aria-hidden="true">{cat.icon}</span> {cat.name}</button>)}
   </nav>
   <div className="my-4 flex gap-2" aria-label="Tipo de conteúdo">
    {(["phrases","words"] as const).map(m=><button type="button" key={m} aria-pressed={mode===m} onClick={()=>{clearExercise();setMode(m);setPosition(0);}} className="rounded-full px-4 py-2 text-xs font-semibold" style={{background:mode===m?"var(--notebook-tile)":"transparent",color:mode===m?green:mutedColor}}>{m==="phrases"?"Frases":"Palavras"}</button>)}
   </div>
   <section className="rounded-[24px] bg-white p-5 sm:p-7" style={{boxShadow:"0 4px 0 var(--notebook-shadow),0 8px 24px oklch(0.31 0.03 160 / .08)"}}>
    <p className="mb-2 text-xs uppercase tracking-wide" style={{color:mutedColor}}>{category.name} · {index+1} de {entries.length}</p>
    <div aria-live="polite"><h2 lang="en" className="break-words font-display text-[27px] font-extrabold leading-tight sm:text-[32px]">{en}</h2>
    <p className="mt-2 text-base" style={{color:mutedColor}}>{pt}</p>
    {pronunciation&&<p className="mt-2 text-sm" style={{color:mutedColor}}>Como soa: <strong style={{color:dark}}>[{pronunciation}]</strong></p>}</div>
    <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-[1fr_1fr_2fr]">
      <button type="button" onClick={()=>listen(1)} className={smallButton} style={{boxShadow:raised}}><Volume2 size={17}/> Ouvir</button>
      <button type="button" onClick={()=>listen(0.7)} className={smallButton} style={{boxShadow:raised}}>🐢 Devagar</button>
      <button type="button" aria-pressed={recording} onClick={speak} className={solidButton+" col-span-2 sm:col-span-1"} style={{background:"linear-gradient(180deg,"+green+","+dark+")",boxShadow:"0 3px 0 "+dark}}><Mic size={18}/> {recording?"Concluir fala":"Falar"}</button>
    </div>
    {(notice||heard||recording)&&<div role="status" className="mt-4 rounded-xl p-3 text-xs leading-relaxed" style={{background:"var(--notebook-tile)"}}>{recording&&<p>Ouvindo… fale em inglês.</p>}{heard&&<p><strong>Reconhecido:</strong> {heard}</p>}{notice&&<p>{match===true?"✓ ":""}{notice}</p>}</div>}
    <div className="mt-6 flex items-center justify-between gap-3">
      <button type="button" disabled={index===0} onClick={()=>move(index-1)} className={smallButton} style={{boxShadow:raised}}>← Anterior</button>
      <button type="button" disabled={index===entries.length-1} onClick={()=>move(index+1)} className={solidButton} style={{background:green,boxShadow:"0 3px 0 "+dark}}>Próxima →</button>
    </div>
   </section>
   <p className="mt-5 text-xs leading-relaxed" style={{color:mutedColor}}>A conferência usa a transcrição de voz do navegador (que pode utilizar um serviço online). Não é uma avaliação fonética. {mode==="words"?"A grafia de som é aproximada: TH e DH indicam sons com a língua entre os dentes.":""}</p>
  </div>
 </main>;
}
