import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { spanish } from "./spanish";

type Preference = "auto" | "pt" | "es";
const key = "alfred.language.v1";
const Language = createContext({
  preference: "auto" as Preference,
  change: (_value: Preference) => {},
  es: false,
});

export function detectLanguage(languages: readonly string[]) {
  for (const tag of languages) {
    const code = tag.toLowerCase().split(/[-_]/)[0];
    if (code === "es" || code === "pt") return code;
  }
  return "pt";
}

export function LanguageProvider({children}: {children: ReactNode}) {
  const [preference, setPreference] = useState<Preference>("auto");
  const [ready, setReady] = useState(false);
  const [automatic, setAutomatic] = useState<"pt" | "es">("pt");
  useEffect(() => {
    const detect = () => setAutomatic(detectLanguage(navigator.languages?.length ? navigator.languages : [navigator.language]));
    detect();
    try {
      const saved = localStorage.getItem(key);
      if (saved === "pt" || saved === "es") setPreference(saved);
    } catch { /* Private browsing */ }
    setReady(true);
    window.addEventListener("languagechange", detect);
    return () => window.removeEventListener("languagechange", detect);
  }, []);
  const [regional, setRegional] = useState<"pt" | "es" | null>(null);
  useEffect(() => {
    if (!ready || preference !== "auto") return;
    const controller = new AbortController();
    // The same-origin endpoint returns a language only. Browser detection works offline.
    void fetch("/api/alfred-language", {
      credentials: "omit", cache: "no-store", signal: controller.signal,
    }).then(async response => {
      if (!response.ok) return;
      const {language} = await response.json();
      if (!controller.signal.aborted && (language === "es" || language === "pt")) {
        setRegional(language);
      }
    }).catch(() => { /* Keep the browser language. */ });
    return () => controller.abort();
  }, [ready, preference]);
  const es = (preference === "auto" ? regional ?? automatic : preference) === "es";
  useEffect(() => { document.documentElement.lang = es ? "es-419" : "pt-BR"; }, [es]);
  function change(value: Preference) {
    setPreference(value);
    try { localStorage.setItem(key, value); } catch { /* Retain the session choice. */ }
  }
  return <Language.Provider value={{es, preference, change}}>{children}</Language.Provider>;
}

export function useLanguage() {
  const context = useContext(Language);
  function t(value: string) {
    return context.es ? spanish[value] ?? value : value;
  }
  return {...context, t};
}

export function LanguagePicker() {
  const {preference, change, es} = useLanguage();
  return <label className="my-2 flex items-center justify-center gap-2 text-xs font-semibold">
    Idioma
    <select className="min-h-10 max-w-full rounded-full border bg-white px-3 text-sm text-emerald-950"
      value={preference} onChange={event => change(event.target.value as Preference)}>
      <option value="auto">Automático ({es ? "ES" : "PT"})</option>
      <option value="pt" lang="pt-BR">Português (Brasil)</option>
      <option value="es" lang="es-419">Español (Latinoamérica)</option>
    </select>
  </label>;
}
