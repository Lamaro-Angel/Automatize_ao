import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { pt, type Dict } from "./pt";
import { en } from "./en";
import { fr } from "./fr";

export type Lang = "pt" | "en" | "fr";
export const LANGS: Lang[] = ["pt", "en", "fr"];
export const dictionaries: Record<Lang, Dict> = { pt, en, fr };
const KEY = "automatize.lang";

/** Português (de Angola) é sempre o padrão; só muda se a pessoa escolher outra língua. */
export function detectLang(saved?: string | null, _browser?: string | null): Lang {
  if (saved && (LANGS as string[]).includes(saved)) return saved as Lang;
  return "pt";
}

function readSaved(): string | null {
  try { return localStorage.getItem(KEY); } catch { return null; }
}

interface Ctx { lang: Lang; t: Dict; setLang: (l: Lang) => void }
const I18nCtx = createContext<Ctx | null>(null);

export function I18nProvider({ children, initial }: { children: ReactNode; initial?: Lang }) {
  const [lang, setLangState] = useState<Lang>(() => initial ?? detectLang(readSaved(), typeof navigator !== "undefined" ? navigator.language : "pt"));
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem(KEY, l); } catch { /* sem armazenamento */ }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-AO" : lang;
    const onWaitlist = window.location.pathname.replace(/\/+$/, "") === "/lista-de-espera";
    document.title = onWaitlist ? dictionaries[lang].waitlist.meta : dictionaries[lang].meta.title;
    window.dispatchEvent(new Event("automatize:lang"));
  }, [lang]);
  const value = useMemo(() => ({ lang, t: dictionaries[lang], setLang }), [lang, setLang]);
  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
}

export function useI18n(): Ctx {
  const c = useContext(I18nCtx);
  if (!c) throw new Error("useI18n fora do I18nProvider");
  return c;
}
