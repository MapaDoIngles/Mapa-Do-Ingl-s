import { useLanguage, LanguagePicker } from "../lib/locale";
import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Check, Headphones, Play, Smartphone, Settings, X } from "lucide-react";

type Language = "en" | "pt" | "es";
type Preferences = { source: "alfred" | "device"; en: string; pt: string; es: string; pace: "normal" | "calm" };
const storageKey = "mdi-voice-preferences-v2";
const defaults: Preferences = {source:"alfred",en:"",pt:"",es:"",pace:"normal"};
let inMemory: Preferences = {...defaults};
export function getVoicePreferences(): Preferences {
  if(typeof window==="undefined")return {...defaults};
  try{
    const raw=window.localStorage.getItem(storageKey);
    if(raw){
      const p=JSON.parse(raw);
      inMemory={source:p.source==="device"?"device":"alfred",en:typeof p.en==="string"?p.en:"",es:typeof p.es==="string"?p.es:"",pt:typeof p.pt==="string"?p.pt:"",pace:p.pace==="calm"?"calm":"normal"};
    }
  }catch{/* settings still work in this session */}
  return {...inMemory};
}
function saveVoicePreferences(p:Preferences){
  inMemory={...p};
  try{window.localStorage.setItem(storageKey,JSON.stringify(p));}catch{/* storage may be blocked */}
}
function availableVoices():SpeechSynthesisVoice[]{
  try{return typeof window==="undefined"?[]:window.speechSynthesis?.getVoices()??[];}catch{return [];}
}
function languageVoices(voices:SpeechSynthesisVoice[],lang:Language){
  const preferred=lang==="en"?"en-us":lang==="es"?"es-mx":"pt-br";
  const score=(v:SpeechSynthesisVoice)=>(v.lang.toLowerCase().replace(/_/g,"-")===preferred?100:0)+(/natural|neural|premium|enhanced/i.test(v.name)?20:0)+(v.default?5:0)+(v.localService?1:0);
  return voices.filter(v=>v.lang.toLowerCase().startsWith(lang)).sort((a,b)=>score(b)-score(a)||a.name.localeCompare(b.name));
}
// Web Speech does not expose a gender attribute. Use recognizable male voice names only.
function maleVoice(v:SpeechSynthesisVoice,lang:Language){
  const name=v.name;
  if(/\bfemale\b/i.test(name))return false;
  if(/\bmale\b/i.test(name))return true;
  return lang==="en"?/\b(david|mark|guy|ryan|george|daniel|james|aaron|fred|tom|alex|arthur|oliver|brian|eric|christopher|roger|matthew|andrew|mike|william|liam|jason|stefan|rishi|reed|rocko|eddy)\b/i.test(name):/\b(daniel|antonio|antônio|duarte|ricardo|felipe|joão|joao|paulo|carlos|thiago|fabio|fábio)\b/i.test(name);
}
function alfredVoice(voices:SpeechSynthesisVoice[],lang:Language){
  return languageVoices(voices,lang).filter(v=>maleVoice(v,lang))[0];
}
export function stopVoice(){try{if(typeof window!=="undefined")window.speechSynthesis?.cancel();}catch{/* browser audio is optional */}}
export function playConfiguredVoice(text:string,lang:Language="en",rate=1,onError?:(message:string)=>void,override?:string){
  try{
    if(typeof window==="undefined"||!window.speechSynthesis||typeof SpeechSynthesisUtterance==="undefined")throw Error();
    const p=getVoicePreferences(), options=languageVoices(availableVoices(),lang);
    const id=override===undefined?p[lang]:override;
    const useAlfred=override===undefined&&p.source==="alfred";
    const voice=useAlfred?(alfredVoice(options,lang) ?? (lang==="es"?options[0]:undefined)):options.find(v=>v.voiceURI===id)||options[0];
    if(useAlfred&&!voice&&lang!=="es"){
      onError?.("Nenhuma voz masculina compatível foi encontrada. Ative uma voz masculina nas configurações do sistema ou selecione Voz do aparelho nos ajustes.");
      return;
    }
    const u=new SpeechSynthesisUtterance(text);
    u.lang=voice?.lang||(lang==="en"?"en-US":lang==="es"?"es-MX":"pt-BR");
    if(voice)u.voice=voice;
    u.rate=rate*(p.pace === "calm" ? 0.85 : 1);
    u.onerror=e=>{if(e.error!=="canceled"&&e.error!=="interrupted")onError?.("Não foi possível reproduzir esta voz. Experimente outra voz do aparelho.");};
    stopVoice();window.speechSynthesis.speak(u);
  }catch{onError?.("O áudio não está disponível neste navegador.");}
}
const green="var(--notebook-green)",dark="var(--notebook-green-dark)",muted="var(--notebook-muted)",tile="var(--notebook-tile)";
const sample={es:"¡Hola! Soy Alfred, tu profesor de inglés. Practiquemos juntos a tu ritmo.",en:"Hello! I am Alfred, your English teacher. Let's practice together.",pt:"Olá! Eu sou Alfred, seu professor. Vamos praticar inglês juntos, no seu ritmo."};
export default function VoiceSettings({className="grid size-10 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10",size=18}:{className?:string;size?:number}){
  const {es, t} = useLanguage();
  const [open,setOpen]=useState(false);
  const [prefs,setPrefs]=useState<Preferences>(defaults);
  const [voices,setVoices]=useState<SpeechSynthesisVoice[]>([]);
  const [notice,setNotice]=useState("");
  useEffect(()=>{
    if(!open)return;
    const refresh=()=>setVoices(availableVoices());
    refresh();
    let synth:SpeechSynthesis|undefined;
    try{synth=window.speechSynthesis;synth?.addEventListener?.("voiceschanged",refresh);}catch{/* optional */}
    const timer=window.setInterval(refresh,700);
    return()=>{window.clearInterval(timer);synth?.removeEventListener?.("voiceschanged",refresh);};
  },[open]);
  function toggle(next:boolean){if(next){stopVoice();setPrefs(getVoicePreferences());setNotice("");}else stopVoice();setOpen(next);}
  function change(p:Preferences){setPrefs(p);saveVoicePreferences(p);setNotice("");}
  function preview(lang:Language,id?:string){setNotice("");playConfiguredVoice(sample[lang],lang,1,setNotice,id);}
  const selection=(active:boolean)=>({borderColor:active?green:"var(--notebook-line)",background:active?tile:"white"});
  function voiceList(lang:Language,title:string){
    const options=languageVoices(voices,lang);
    const chosen=options.some(v=>v.voiceURI===prefs[lang])?prefs[lang]:"";
    return <section className="space-y-2">
      <h3 className="text-xs font-bold">{title}</h3>
      <button type="button" aria-pressed={!chosen} onClick={()=>change({...prefs,[lang]:""})} className="flex w-full items-center justify-between gap-2 rounded-[13px] border px-3 py-2 text-left" style={selection(!chosen)}>
        <span><strong className="block text-xs">{es?"Automática (recomendada)":"Automática (recomendado)"}</strong><small className="block text-[10px] leading-snug" style={{color:muted}}>{options[0]?t("O app usa a melhor voz disponível: ")+options[0].name:t("O navegador escolhe a voz quando disponível.")}</small></span>{!chosen&&<Check size={15} style={{color:green}}/>}
      </button>
      {options.map(v=><div key={v.voiceURI} className="flex items-center gap-2 rounded-[13px] border p-1.5" style={selection(chosen===v.voiceURI)}>
        <button type="button" aria-label={t("Ouvir ")+v.name} onClick={()=>preview(lang,v.voiceURI)} className="grid size-9 shrink-0 place-items-center rounded-full" style={{background:tile,color:dark}}><Play size={13} fill="currentColor"/></button>
        <button type="button" aria-pressed={chosen===v.voiceURI} onClick={()=>change({...prefs,[lang]:v.voiceURI})} className="flex min-w-0 flex-1 items-center justify-between gap-2 py-1 text-left"><span className="min-w-0"><strong className="block break-words text-xs font-semibold">{v.name}</strong><small className="block text-[10px]" style={{color:muted}}>{v.lang} · {v.localService?"Local":"Online"}{/natural|neural|premium|enhanced/i.test(v.name)?" · Natural":""}</small></span>{chosen===v.voiceURI&&<Check size={15} className="shrink-0" style={{color:green}}/>}</button>
      </div>)}
      {!options.length&&<p className="text-[11px] leading-relaxed" style={{color:muted}}>{t("Nenhuma voz listada ainda. As opções dependem do sistema e do navegador.")}</p>}
    </section>;
  }
  return <Dialog.Root open={open} onOpenChange={toggle}>
    <Dialog.Trigger asChild><button type="button" className={className} aria-label={es ? "Ajustes de idioma y voz" : "Configurações de idioma e voz"}><Settings size={size}/></button></Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-[3px]"/>
      <Dialog.Content className="voice-settings-dialog fixed left-1/2 top-1/2 z-[61] flex max-h-[calc(100dvh-24px)] w-[calc(100%-32px)] max-w-[390px] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[22px] bg-white outline-none" style={{color:"var(--notebook-ink)",boxShadow:"0 4px 0 var(--notebook-shadow),0 18px 50px rgba(0,0,0,.20)"}}>
        <header className="flex shrink-0 items-start justify-between gap-3 border-b p-4" style={{borderColor:"var(--notebook-line)"}}>
          <div><p className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{color:green}}>Ajustes</p><Dialog.Title className="font-display text-lg font-extrabold leading-tight">{es ? "Idioma y voz" : "Idioma e voz"}</Dialog.Title><Dialog.Description className="mt-1 text-xs" style={{color:muted}}>{es ? "Elige el idioma de la aplicación y la voz de Alfred." : "Escolha o idioma do aplicativo e a voz do Alfred."}</Dialog.Description></div>
          <Dialog.Close asChild><button type="button" aria-label={t("Fechar ajustes")} className="grid size-9 shrink-0 place-items-center rounded-full" style={{background:tile}}><X size={17}/></button></Dialog.Close>
        </header>
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4">
          <LanguagePicker/>
          <div className="space-y-2">
            <button type="button" aria-pressed={prefs.source==="alfred"} onClick={()=>{stopVoice();change({...prefs,source:"alfred"});}} className="flex w-full items-center gap-3 rounded-[18px] border p-3 text-left" style={selection(prefs.source==="alfred")}>
              <span className="grid size-10 shrink-0 place-items-center rounded-full" style={{background:green,color:"white"}}><Headphones size={19}/></span><span className="flex-1"><strong className="block text-xs">{t("Voz do Alfred")}</strong><small className="block text-[11px] leading-snug" style={{color:muted}}>{t("Voz masculina padrão do professor. Usa uma voz compatível do aparelho enquanto a voz dedicada é preparada.")}</small></span>{prefs.source==="alfred"&&<Check size={17} style={{color:green}}/>}
            </button>
            <button type="button" aria-pressed={prefs.source==="device"} onClick={()=>{stopVoice();change({...prefs,source:"device"});}} className="flex w-full items-center gap-3 rounded-[18px] border p-3 text-left" style={selection(prefs.source==="device")}><span className="grid size-10 shrink-0 place-items-center rounded-full bg-white" style={{color:green}}><Smartphone size={19}/></span><span className="flex-1"><strong className="block text-xs">{t("Voz do aparelho")}</strong><small className="block text-[11px] leading-snug" style={{color:muted}}>{t("Escolha outras vozes disponíveis neste dispositivo.")}</small></span>{prefs.source==="device"&&<Check size={17} style={{color:green}}/>}</button>
            <button type="button" onClick={()=>preview("en")} className="flex min-h-10 w-full items-center justify-center gap-2 rounded-full border text-xs font-semibold" style={{boxShadow:"0 2px 0 var(--notebook-shadow)"}}><Play size={13} fill="currentColor"/> {prefs.source==="alfred"?t("Ouvir a voz do Alfred"):t("Ouvir a voz selecionada")}</button>
            {prefs.source==="alfred"&&<p className="text-[11px] leading-relaxed" style={{color:muted}}>{alfredVoice(voices,"en")?t("Inglês: ")+alfredVoice(voices,"en")!.name:t("A voz masculina depende das vozes instaladas no aparelho.")} {alfredVoice(voices,es?"es":"pt")?t("Português: ")+alfredVoice(voices,es?"es":"pt")!.name+".":""} {t("A voz dedicada ainda não foi conectada.")}</p>}
          </div>
          {prefs.source==="device"&&<><div className="border-t pt-3" style={{borderColor:"var(--notebook-line)"}}>{voiceList("en",t("🇺🇸 Voz do aparelho: inglês"))}</div>
          {voiceList(es?"es":"pt",t("🇧🇷 Voz do aparelho: português"))}</>}
          <section><h3 className="mb-2 text-xs font-bold">{t("Ritmo da fala")}</h3><div className="grid grid-cols-2 gap-2">{(["normal","calm"] as const).map(p=><button key={p} type="button" aria-pressed={prefs.pace===p} onClick={()=>change({...prefs,pace:p})} className="min-h-10 rounded-[13px] border text-xs font-semibold" style={selection(prefs.pace===p)}>{p==="normal"?"Normal":t("Mais calmo")}</button>)}</div></section>
          {notice&&<p role="status" className="text-xs" style={{color:muted}}>{t(notice)}</p>}
        </div>
        <footer className="shrink-0 border-t p-4" style={{borderColor:"var(--notebook-line)"}}><Dialog.Close asChild><button type="button" className="min-h-11 w-full rounded-full text-sm font-bold text-white" style={{background:"linear-gradient(180deg,"+green+","+dark+")",boxShadow:"0 3px 0 "+dark}}>{t("Pronto")}</button></Dialog.Close></footer>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}

