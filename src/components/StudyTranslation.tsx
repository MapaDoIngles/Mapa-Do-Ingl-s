import { useEffect, useState } from "react";
import { useLanguage } from "../lib/locale";

type Translator = { translate: (text: string) => Promise<string> };
type Pair = { sourceLanguage: string; targetLanguage: string };
type BrowserTranslation = {
  availability: (pair: Pair) => Promise<string>;
  create: (pair: Pair) => Promise<Translator>;
};
let translator: Promise<Translator | undefined> | undefined;
async function installedTranslator() {
  const api = (window as unknown as {Translator?: BrowserTranslation}).Translator;
  const pair = {sourceLanguage: "pt", targetLanguage: "es"};
  // Use only installed language packs. Never trigger a download or send study data.
  if (api && await api.availability(pair) === "available") return api.create(pair);
}

const glossary: Record<string,string> = {
  "Como se soletra?":"¿Cómo se deletrea?", "Soletre-se…":"Se deletrea…",
  "Meu nome é Ana.":"Me llamo Ana.", "Como se soletra…?":"¿Cómo se deletrea…?",
  "Soletre, por favor.":"Deletréalo, por favor.", "Com A maiúsculo":"Con A mayúscula",
  "Dois L":"Doble L", "Café":"Café", "Livro":"Libro", "Nome":"Nombre",
  "E-mail":"Correo electrónico", "Cidade":"Ciudad", "Olá, como vai?":"Hola, ¿cómo estás?",
  "Meu nome é…":"Me llamo…", "Prazer em conhecer":"Mucho gusto", "De onde você é?":"¿De dónde eres?",
  "Sou do Brasil":"Soy de Brasil", "O que você faz?":"¿A qué te dedicas?",
  "Quantos anos você tem?":"¿Cuántos años tienes?", "Este é meu amigo":"Este es mi amigo",
  "Até mais":"Hasta luego", "Tenha um bom dia":"Que tengas un buen día",
  "Bom dia":"Buenos días", "Boa tarde":"Buenas tardes", "Boa noite":"Buenas noches",
  "Como vão as coisas?":"¿Cómo van las cosas?", "Há quanto tempo":"¡Cuánto tiempo!",
  "Qual é o seu nome?":"¿Cómo te llamas?", "Onde você mora?":"¿Dónde vives?"
};

export default function StudyTranslation({text}: {text: string}) {
  const {es} = useLanguage();
  const [result, setResult] = useState<{source:string; value:string}>();
  useEffect(() => {
    if (!es || glossary[text]) return;
    let active = true;
    translator ??= installedTranslator();
    void translator.then(async service => {
      if (!service || !active) return;
      const value = await service.translate(text);
      if (active) setResult({source:text, value});
    }).catch(() => { translator = undefined; });
    return () => { active = false; };
  }, [es, text]);
  if (!es) return <>{text}</>;
  const value = glossary[text] ?? (result?.source === text ? result.value : undefined);
  return value ? <>{value}</> : <span lang="pt-BR">PT · {text}</span>;
}
