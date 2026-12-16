import VoiceSettings from "./VoiceSettings";
import { useLanguage } from "../lib/locale";
import { useState } from "react";
import { GraduationCap, Eye, EyeOff } from "lucide-react";

// Shared entrance code, not a user password or security boundary.
// Never reuse this code for API access or premium entitlements.
const entranceKey = "KXM@8vU3";
export const entranceStorageKey = "mdi.entrance.v2";
export function readEntranceName():string {
  try {
    const data=JSON.parse(window.localStorage.getItem(entranceStorageKey)||"null");
    return typeof data?.name==="string"&&data.name.trim().length>=2 ? data.name.trim().slice(0,80) : "";
  } catch { return ""; }
}
export default function SimpleEntrance({onEnter}:{onEnter:(name:string)=>void}) {
  const {t} = useLanguage();
  const [name,setName]=useState("");
  const [key,setKey]=useState("");
  const [visible,setVisible]=useState(false);
  const [error,setError]=useState("");
  function enter(){
    const clean=name.trim().replace(/\s+/g," ").slice(0,80);
    if(clean.length<2){setError(t("Informe seu nome."));return;}
    if(key!==entranceKey){setError(t("Confira a chave de acesso recebida na área de membros."));return;}
    try{window.localStorage.setItem(entranceStorageKey,JSON.stringify({name:clean}));}catch{/* usable in this session */}
    setKey("");setError("");onEnter(clean);
  }
  const field="block w-full min-h-11 rounded-full border bg-white px-4 py-2.5 text-base outline-none focus-visible:ring-2";
  return <main className="atlas flex min-h-dvh items-center justify-center !pb-0 px-4 py-8" style={{background:"linear-gradient(155deg,var(--notebook-green),var(--notebook-green-dark))"}}>
    <section className="relative w-full max-w-[370px] rounded-[24px] bg-white p-6 sm:p-7" style={{boxShadow:"0 6px 0 var(--notebook-shadow),0 18px 46px rgba(0,0,0,.20)"}}>
      <VoiceSettings className="absolute right-3 top-3 grid size-10 place-items-center rounded-full text-emerald-900 hover:bg-emerald-50"/>
      <div className="mx-auto mb-4 grid size-[76px] place-items-center rounded-full" style={{background:"var(--notebook-green)",color:"var(--notebook-gold)"}}><GraduationCap size={42} strokeWidth={1.8}/></div>
      <h1 className="text-center font-display text-xl font-extrabold leading-tight">{t("Professor de Inglês")} <span style={{color:"var(--notebook-green)"}}>{t("com IA")}</span></h1>
      <p className="mt-1 text-center text-[10px] font-bold uppercase tracking-[.22em]" style={{color:"var(--notebook-muted)"}}>{t("Mapa do Inglês")}</p>
      <p className="mb-6 mt-3 text-center text-xs" style={{color:"var(--notebook-muted)"}}>{t("Converse, erre e seja corrigido na hora.")}</p>
      <form className="space-y-4" onSubmit={e=>{e.preventDefault();enter();}}>
        <label className="block text-xs font-semibold">{t("Seu nome")}<input required minLength={2} maxLength={80} autoComplete="given-name" value={name} onChange={e=>{setName(e.target.value);setError("");}} placeholder={t("Como o professor deve te chamar")} className={field+" mt-1.5"}/></label>
        <label className="block text-xs font-semibold">{t("CHAVE DE ACESSO")}<span className="relative mt-1.5 block"><input required type={visible?"text":"password"} autoComplete="off" maxLength={80} value={key} onChange={e=>{setKey(e.target.value);setError("");}} placeholder={t("Chave recebida na área de membros")} className={field+" pr-12"}/><button type="button" aria-label={visible?t("Ocultar chave"):t("Mostrar chave")} onClick={()=>setVisible(v=>!v)} className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full">{visible?<EyeOff size={17}/>:<Eye size={17}/>}</button></span></label>
        {error&&<p role="alert" className="text-xs text-red-700">{t(error)}</p>}
        <button type="submit" className="min-h-11 w-full rounded-full px-4 py-3 text-sm font-bold text-white" style={{background:"linear-gradient(180deg,var(--notebook-green),var(--notebook-green-dark))",boxShadow:"0 3px 0 var(--notebook-green-dark)"}}>Entrar</button>
      </form>
    </section>
  </main>;
}

