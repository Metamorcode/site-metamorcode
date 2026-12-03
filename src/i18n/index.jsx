import { createContext, useContext } from "react";
import pt from "./pt";
import es from "./es";
import en from "./en";
import fr from "./fr";

// Idiomas do site. O português é o principal e não tem prefixo no endereço
// (metamorcode.com/empresa); os outros usam /es, /en e /fr.
export const LANGS = [
  { code: "pt", prefix: "", label: "PT", htmlLang: "pt-PT", ogLocale: "pt_PT" },
  { code: "es", prefix: "/es", label: "ES", htmlLang: "es", ogLocale: "es_ES" },
  { code: "en", prefix: "/en", label: "EN", htmlLang: "en", ogLocale: "en_GB" },
  { code: "fr", prefix: "/fr", label: "FR", htmlLang: "fr", ogLocale: "fr_FR" },
];

const DICTS = { pt, es, en, fr };

const LangContext = createContext({ lang: LANGS[0], t: pt });

export function LangProvider({ code, children }) {
  const lang = LANGS.find((l) => l.code === code) ?? LANGS[0];
  return (
    <LangContext.Provider value={{ lang, t: DICTS[lang.code] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

// Caminho dentro do idioma atual: path("/empresa") -> "/en/empresa" em inglês.
export function useLocalPath() {
  const { lang } = useLang();
  return (path = "/") => {
    if (path === "/") return lang.prefix || "/";
    return lang.prefix + path;
  };
}

// Tira o prefixo de idioma de um caminho: "/en/empresa" -> "/empresa".
export function stripLang(pathname) {
  const m = pathname.match(/^\/(es|en|fr)(\/.*)?$/);
  if (!m) return pathname || "/";
  return m[2] || "/";
}
