import { useState } from "react";
import { GraduationCap, Eye, EyeOff, ArrowLeft } from "lucide-react";
export type Student = { id: string; name: string; email: string };
export type AccessResult = { student?: Student; error?: string; sent?: boolean };
export type AccessActions = {
 login:(input:{name:string;email:string;password:string})=>Promise<AccessResult>;
 requestCode:(input:{name:string;email:string;key:string})=>Promise<AccessResult>;
 activate:(input:{name:string;email:string;key:string;code:string;password:string})=>Promise<AccessResult>;
};
const green="var(--notebook-green)",dark="var(--notebook-green-dark)",muted="var(--notebook-muted)";
const field="block w-full min-h-11 rounded-full border bg-white px-4 py-2.5 text-base outline-none focus-visible:ring-2";
const primary="min-h-11 w-full rounded-full px-4 py-3 text-sm font-bold text-white disabled:opacity-60";
const gradient={background:"linear-gradient(180deg,"+green+","+dark+")",boxShadow:"0 3px 0 "+dark};
export default function StudentAccess({actions,onAuthenticated}:{actions:AccessActions;onAuthenticated:(student:Student)=>void}){
 const [mode,setMode]=useState<"login"|"first"|"verify">("login");
 const [name,setName]=useState("");const [email,setEmail]=useState("");const [key,setKey]=useState("");const [code,setCode]=useState("");
 const [password,setPassword]=useState("");const [confirm,setConfirm]=useState("");const [visible,setVisible]=useState(false);
 const [busy,setBusy]=useState(false);const [error,setError]=useState("");
 function switchMode(next:"login"|"first"|"verify"){setMode(next);setError("");setPassword("");setConfirm("");setCode("");}
 async function submit(){
  if(busy)return;setError("");
  if(name.trim().length<2){setError("Informe seu nome.");return;}
  if(mode==="verify"&&(password.length<10||password!==confirm)){setError("Use uma senha de pelo menos 10 caracteres e confirme-a corretamente.");return;}
  setBusy(true);
  try{
   const data={name:name.trim(),email:email.trim().toLowerCase()};
   const result=mode==="login"?await actions.login({...data,password}):mode==="first"?await actions.requestCode({...data,key}):await actions.activate({...data,key,code:code.trim(),password});
   if(result.student){setPassword("");setConfirm("");setKey("");setCode("");onAuthenticated(result.student);}
   else if(result.sent)switchMode("verify");
   else setError(result.error||"Não foi possível concluir. Tente novamente.");
  }catch{setError("Não foi possível conectar. Tente novamente.");}
  finally{setBusy(false);}
 }
 return <main className="atlas flex min-h-dvh items-center justify-center !pb-0 px-4 py-8" style={{background:"linear-gradient(155deg,var(--notebook-green),var(--notebook-green-dark))"}}>
  <section className="w-full max-w-[370px] rounded-[24px] bg-white p-6 sm:p-7" style={{boxShadow:"0 6px 0 var(--notebook-shadow),0 18px 46px rgba(0,0,0,.20)"}}>
   <div className="mx-auto mb-4 grid size-[76px] place-items-center rounded-full" style={{background:green,color:"var(--notebook-gold)"}}><GraduationCap size={42} strokeWidth={1.8}/></div>
   <h1 className="text-center font-display text-xl font-extrabold leading-tight">Professor de Inglês <span style={{color:green}}>com IA</span></h1>
   <p className="mt-1 text-center text-[10px] font-bold uppercase tracking-[.22em]" style={{color:muted}}>Mapa do Inglês</p>
   <p className="mb-5 mt-3 text-center text-xs" style={{color:muted}}>Converse com Alfred, erre e seja corrigido na hora.</p>
   <form className="space-y-3" onSubmit={e=>{e.preventDefault();void submit();}}>
    <label className="block text-xs font-semibold">Seu nome<input required minLength={2} maxLength={80} autoComplete="name" readOnly={mode==="verify"} value={name} onChange={e=>setName(e.target.value)} placeholder="Como o professor deve te chamar" className={field+" mt-1.5"}/></label>
    <label className="block text-xs font-semibold">E-mail da compra<input required type="email" maxLength={254} autoComplete="email" readOnly={mode==="verify"} value={email} onChange={e=>setEmail(e.target.value)} placeholder="O mesmo e-mail usado na compra" className={field+" mt-1.5"}/></label>
    {mode==="first"&&<label className="block text-xs font-semibold">CHAVE DE ACESSO<input required type="password" maxLength={256} autoComplete="off" value={key} onChange={e=>setKey(e.target.value)} placeholder="Chave recebida na área de membros" className={field+" mt-1.5"}/></label>}
    {mode==="verify"&&<><p className="text-xs leading-relaxed" style={{color:muted}}>Se sua compra estiver cadastrada, você receberá um código no e-mail informado. Use esse código para definir sua senha.</p><label className="block text-xs font-semibold">Código de confirmação<input required inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6,10}" maxLength={10} value={code} onChange={e=>setCode(e.target.value)} placeholder="Código recebido por e-mail" className={field+" mt-1.5"}/></label></>}
    {mode!=="first"&&<label className="block text-xs font-semibold">{mode==="verify"?"Crie sua senha":"Senha de acesso"}<span className="relative mt-1.5 block"><input required type={visible?"text":"password"} autoComplete={mode==="verify"?"new-password":"current-password"} minLength={mode==="verify"?10:1} maxLength={128} value={password} onChange={e=>setPassword(e.target.value)} placeholder={mode==="verify"?"Pelo menos 10 caracteres":"Digite sua senha"} className={field+" pr-12"}/><button type="button" aria-label={visible?"Ocultar senha":"Mostrar senha"} onClick={()=>setVisible(v=>!v)} className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full">{visible?<EyeOff size={17}/>:<Eye size={17}/>}</button></span></label>}
    {mode==="verify"&&<label className="block text-xs font-semibold">Confirme sua senha<input required type={visible?"text":"password"} minLength={10} maxLength={128} autoComplete="new-password" value={confirm} onChange={e=>setConfirm(e.target.value)} className={field+" mt-1.5"}/></label>}
    {error&&<p role="alert" className="text-xs text-red-700">{error}</p>}
    <button type="submit" disabled={busy} className={primary} style={gradient}>{busy?"Aguarde…":mode==="login"?"Entrar":mode==="first"?"Confirmar meu acesso":"Criar minha senha"}</button>
   </form>
   <button type="button" disabled={busy} onClick={()=>switchMode(mode==="login"?"first":"login")} className="mt-4 flex min-h-10 w-full items-center justify-center gap-2 text-xs font-bold" style={{color:green}}>{mode==="login"?"Primeiro acesso? Criar minha senha":<><ArrowLeft size={14}/> Já tenho uma conta</>}</button>
   {mode==="login"&&<button type="button" disabled={busy} onClick={()=>switchMode("first")} className="block w-full text-center text-xs" style={{color:muted}}>Esqueci minha senha</button>}
  </section>
 </main>;
}
export function StudentPasswordChange({change,onClose}:{change:(input:{currentPassword:string;password:string})=>Promise<AccessResult>;onClose:()=>void}){
 const [currentPassword,setCurrent]=useState("");const [password,setPassword]=useState("");const [confirm,setConfirm]=useState("");const [notice,setNotice]=useState("");const [busy,setBusy]=useState(false);
 return <main className="atlas min-h-dvh p-5"><section className="mx-auto max-w-sm rounded-2xl bg-white p-5"><button type="button" onClick={onClose} className="mb-4 flex items-center gap-2 text-sm"><ArrowLeft size={16}/> Voltar</button><h1 className="font-display text-xl font-bold">Alterar minha senha</h1><form className="mt-4 space-y-3" onSubmit={async e=>{e.preventDefault();if(busy)return;if(password!==confirm){setNotice("As senhas não coincidem.");return;}setBusy(true);setNotice("");try{const r=await change({currentPassword,password});if(r.error)setNotice(r.error);else {setCurrent("");setPassword("");setConfirm("");setNotice("Senha alterada com sucesso.");}}catch{setNotice("Não foi possível alterar a senha.");}finally{setBusy(false);}}}><label className="block text-xs font-semibold">Senha atual<input required type="password" autoComplete="current-password" value={currentPassword} onChange={e=>setCurrent(e.target.value)} className={field+" mt-1"}/></label><label className="block text-xs font-semibold">Nova senha<input required type="password" minLength={10} maxLength={128} autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} className={field+" mt-1"}/></label><label className="block text-xs font-semibold">Confirme a nova senha<input required type="password" minLength={10} maxLength={128} autoComplete="new-password" value={confirm} onChange={e=>setConfirm(e.target.value)} className={field+" mt-1"}/></label><button disabled={busy} type="submit" className={primary} style={gradient}>{busy?"Salvando…":"Salvar nova senha"}</button>{notice&&<p role="status" className="text-xs">{notice}</p>}</form></section></main>;
}

export function StudentAccessPreview(){
  const previewStudent={id:"preview",name:"Felipe",email:"aluno@example.com"};
  const [student,setStudent]=useState<Student|null>(null);
  const [changing,setChanging]=useState(false);
  const disabled=async ():Promise<AccessResult>=>({error:"Esta é uma prévia visual. Nenhum dado foi enviado ou salvo."});
  return <>
    <div role="status" className="fixed top-0 left-0 right-0 z-50 flex flex-wrap items-center justify-center gap-3 bg-amber-100 px-3 py-2 text-center text-xs text-amber-950"><span>Prévia visual — não informe dados ou senhas reais.</span><a href="/" className="font-bold underline">Voltar ao aplicativo</a><button type="button" className="font-bold underline" onClick={()=>{setStudent(previewStudent);setChanging(false);}}>Ver saudação de exemplo</button></div>
    {changing?<StudentPasswordChange change={disabled} onClose={()=>setChanging(false)}/>:student?<main className="atlas flex min-h-dvh items-center justify-center p-6"><section className="w-full max-w-sm rounded-2xl bg-white p-6"><h1 className="font-display text-2xl font-bold">Olá, {student.name}!</h1><p className="mt-2">Seu professor está pronto. Vamos começar?</p><div className="mt-4 flex gap-2"><button type="button" onClick={()=>setChanging(true)} className="rounded-full border px-4 py-2">Alterar senha</button><button type="button" onClick={()=>setStudent(null)} className="rounded-full border px-4 py-2">Voltar ao login</button></div></section></main>:<StudentAccess actions={{login:disabled,requestCode:async()=>({sent:true}),activate:disabled}} onAuthenticated={()=>{}}/>}
  </>;
}
