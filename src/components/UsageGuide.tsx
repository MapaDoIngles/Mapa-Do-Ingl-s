import { useLanguage } from "../lib/locale";
import VoiceSettings from "./VoiceSettings";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check } from "lucide-react";

export const teacherPrompt = "Você é meu professor de inglês. Eu sou brasileiro e falo português.\n\nRegras:\n- Explique SEMPRE em português. O inglês aparece só nos exemplos e na prática.\n- Frases curtas, um assunto por mensagem, e sempre termine com uma pergunta para mim.\n- Quando eu escrever em inglês: primeiro reaja ao que eu disse, depois mostre \"Pequeno ajuste:\" com a frase corrigida, depois \"Por quê?\" com uma linha de explicação, e volte a conversar.\n- Corrija no máximo dois erros por mensagem, os que mais atrapalham o entendimento.\n- Quando ensinar uma palavra difícil, escreva a pronúncia aproximada em português entre colchetes, como through [thrú]. Nada de símbolo fonético.\n- Se eu disser que não entendi, explique de outro jeito, com um exemplo do dia a dia.\n\nMeu nível de inglês é [seu nível]. Eu preciso de inglês para [seu objetivo]. Tenho [seus minutos] minutos por dia. O que mais me dá trabalho é [sua dificuldade].\n\nPode começar me fazendo uma pergunta.";
const portugueseSections = [["O que é isto",["Isto não é um curso com aulas em ordem. É um professor disponível a qualquer hora, inclusive às onze da noite, quando a dúvida aparece.","Ele existe para você falar. O kit de mapas mentais mostra o conteúdo; aqui você usa esse conteúdo com alguém do outro lado."]],["Como começar",["Na primeira vez que você abre O Professor, ele faz 4 perguntas: seu nível, para que você precisa de inglês, quantos minutos por dia você tem e o que mais te dá trabalho.","Essas respostas ajudam o professor a adaptar os exemplos, as lições e a prática ao seu perfil. Responda com sinceridade, principalmente na do nível. Se mudar de ideia, é só tocar em “Editar meu perfil” dentro do chat."]],["A rotina de 10 minutos",["Escolha um mapa do kit. Olhe com calma por dois minutos.","Abra o chat e escreva só o assunto do mapa, em poucas palavras: “passado”, “aeroporto”, “família” ou “quiz de comida”. Peça ao professor uma lição ou um quiz desse tema. Pratique por oito minutos nesse mesmo assunto.","É a repetição que fixa. Um mapa e uma conversa por dia valem mais do que três horas no domingo."]],["Como pedir melhor",["Seu nível fica guardado no perfil e ajuda o professor a adaptar as lições. Se estiver fácil ou difícil demais, mude em “Editar meu perfil”.","Um pedido de cada vez, em poucas palavras: “quiz de roupas”, “como se diz geladeira”, “corrigir uma frase minha”. Assim fica mais fácil focar em cada dúvida.","Não entendeu? Escreva “não entendi”, “mais fácil” ou “explica de novo”. Travou numa pergunta? Escreva “dica”. Não tem por que fingir que entendeu."]],["Plano Fluência: voz e mapas",["O Plano Prática traz o professor por texto, as lições, os comandos prontos e o Treino de Fala. O Plano Fluência prevê também a conversa por voz, os Mapas do Inglês Falado e a prática com áudio na biblioteca 360 Mapas Falados.","No Treino de Fala, você pode ouvir e repetir palavras e frases. O botão Falar usa o reconhecimento de voz do navegador quando disponível e autorizado.","Mapas do Inglês Falado: 16 mapas exclusivos sobre o inglês que se fala e não se escreve, como gonna, wanna, entonação e reações. Na biblioteca 360 Mapas Falados, você pode abrir os mapas do kit e ler as frases. As imagens precisam de internet no primeiro carregamento.","Toque em qualquer cadeado 🔒 para conhecer o Plano Fluência. A ativação por chave e os recursos exclusivos de voz ainda estão em preparação."]],["Se o professor errar",["Pode acontecer: o professor às vezes entende errado o que você escreveu, ou corrige algo que já estava certo.","Quem manda é o mapa. Use o professor para praticar e conversar, não para ditar regra. Se a resposta bater de frente com o material do kit, confira o kit."]],["Como usar de graça",["Se um dia você quiser praticar em outra IA gratuita, o professor daqui cabe em um texto. Copie o bloco abaixo, cole na IA que você usar e troque o que está entre colchetes."]]] as const;
const green = "var(--notebook-green)";
const dark = "var(--notebook-green-dark)";
const mutedColor = "var(--notebook-muted)";
const shadow = "0 4px 0 var(--notebook-shadow),0 7px 16px oklch(0.31 0.03 160 / .08)";

export default function UsageGuide({onBack}:{onBack:()=>void}) {
  const {es, t} = useLanguage();
  const sections = es ? [
    ["Cómo funciona",["El profesor está disponible cuando tengas dudas. Los mapas te muestran el contenido y aquí puedes practicarlo conversando."]],
    ["Cómo empezar",["Responde cuatro preguntas sobre tu nivel, objetivo, tiempo y dificultad principal. Puedes cambiar tus respuestas en Editar mi perfil dentro del chat."]],
    ["Una rutina de 10 minutos",["Estudia un mapa durante dos minutos. Pide una clase o un quiz sobre ese tema, por ejemplo, el pasado o el aeropuerto. Practica ocho minutos y repite la rutina cada día."]],
    ["Cómo pedir ayuda",["Haz una petición a la vez. Prueba con «corrige mi frase», «no entendí», «más fácil» o «dame una pista». Ajusta tu nivel si las actividades son demasiado fáciles o difíciles."]],
    ["Plan Fluidez, voz y mapas",["El Plan Práctica incluye el chat, las clases, los comandos y la Práctica Oral. Escucha y repite palabras o frases. Para comprobar tu pronunciación, permite el uso del micrófono en un navegador compatible.","El Plan Fluidez añade conversación por voz, 16 mapas de inglés hablado y prácticas con audio en la biblioteca de 360 mapas. Necesitas internet para cargar las imágenes por primera vez. Toca un candado para conocer el plan."]],
    ["Si el profesor se equivoca",["A veces el profesor puede malinterpretar una respuesta. Si una corrección contradice el material, consulta el mapa del kit."]],
    ["Cómo practicar gratis",["Copia el texto de abajo en otra IA gratuita y completa los datos entre corchetes."]]
  ] as const : portugueseSections;
  const prompt = es ? `Eres mi profesor de inglés. Hablo español. Explica en español latinoamericano y usa inglés para los ejemplos y la práctica. Usa frases cortas y un tema por mensaje. Termina con una pregunta.
Cuando escriba en inglés, responde al contenido, muestra la frase corregida y explica brevemente por qué. Corrige como máximo dos errores importantes. Para palabras difíciles, escribe una pronunciación aproximada para hispanohablantes entre corchetes. Si no entiendo, usa otro ejemplo cotidiano.
Mi nivel es [nivel]. Necesito inglés para [objetivo]. Tengo [minutos] minutos al día. Mi mayor dificultad es [dificultad]. Empieza con una pregunta.` : teacherPrompt;
  const [copied,setCopied]=useState(false);
  const [notice,setNotice]=useState("");
  const promptBox=useRef<HTMLTextAreaElement>(null);
  const timer=useRef<number|null>(null);
  useEffect(()=>()=>{if(timer.current!==null)window.clearTimeout(timer.current);},[]);
  async function copyPrompt(){
    if(timer.current!==null)window.clearTimeout(timer.current);
    setCopied(false);setNotice("");
    let ok=false;
    try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(prompt);ok=true;}}catch{/* try selection fallback */}
    if(!ok&&promptBox.current){try{promptBox.current.focus();promptBox.current.select();ok=document.execCommand("copy");}catch{/* manual copy remains available */}}
    if(ok){setCopied(true);setNotice("Texto completo copiado.");timer.current=window.setTimeout(()=>{setCopied(false);setNotice("");},2500);}
    else{setNotice(t("Selecione o texto da caixa e copie com Ctrl+C ou pelo menu do celular."));}
  }
  return <main className="atlas min-h-dvh">
    <header className="sticky top-0 z-30 text-white shadow-sm" style={{background:"linear-gradient(180deg,"+green+","+dark+")"}}>
      <div className="mx-auto flex max-w-[720px] items-center gap-3 px-4 py-3">
        <button type="button" aria-label={t("Voltar ao início")} onClick={onBack} className="grid size-10 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10"><ArrowLeft size={18}/></button>
        <div className="min-w-0 flex-1"><h1 className="font-display text-lg font-extrabold leading-tight">{t("Guia de Uso")}</h1><p className="text-xs" style={{color:"var(--notebook-gold)"}}>{t("Em 10 minutos por dia.")}</p></div>
        <VoiceSettings className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10"/>
      </div>
    </header>
    <div className="mx-auto max-w-[620px] space-y-6 px-4 pb-10 pt-5 sm:px-5">
      <p className="pb-1 text-sm leading-relaxed" style={{color:mutedColor}}>{t("Sete coisas para você tirar o máximo do professor. Leva menos de cinco minutos para ler.")}</p>
      {sections.map(([title,paragraphs],i)=><article key={title} className="rounded-[24px] bg-white p-5 sm:p-6" style={{boxShadow:shadow}}>
        <p className="mb-1 text-xs font-semibold tabular-nums" style={{color:green}}>{String(i+1).padStart(2,"0")}</p>
        <h2 className="font-display text-xl font-extrabold leading-tight" style={{color:"var(--notebook-ink)"}}>{title}</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed">{paragraphs.map(p=><p key={p}>{p}</p>)}</div>
        {i===6&&<div className="mt-5 space-y-3">
          <textarea ref={promptBox} aria-label={t("Texto completo do professor de inglês para copiar")} readOnly spellCheck={false} value={prompt} className="block h-[265px] w-full resize-none overflow-y-auto rounded-xl border-0 p-4 text-xs leading-relaxed focus-visible:ring-2" style={{background:"var(--notebook-tile)",color:"var(--notebook-ink)",scrollbarWidth:"auto",scrollbarColor:"var(--notebook-muted) transparent"}}/>
          <button type="button" onClick={()=>void copyPrompt()} className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold text-white focus-visible:ring-2" style={{background:"linear-gradient(180deg,"+green+","+dark+")",boxShadow:"0 3px 0 "+dark}}>{copied?<><Check size={17}/> {t("Texto copiado!")}</>:"Copiar este texto"}</button>
          {notice&&<p role="status" className="text-xs" style={{color:mutedColor}}>{t(notice)}</p>}
        </div>}
      </article>)}
    </div>
  </main>;
}

