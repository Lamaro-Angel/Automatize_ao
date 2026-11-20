import { useEffect, useRef, useState } from "react";
import { LANGS, useI18n } from "../i18n";
import { whatsappLink } from "../config";
import { useFullSite } from "../siteMode";

const LANG_NAMES: Record<string, string> = { pt: "Português", en: "English", fr: "Français" };

function LangMenu() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div className="lang-menu" ref={box}>
      <button type="button" className="lang-btn" aria-haspopup="listbox" aria-expanded={open} aria-label={t.nav.language} onClick={() => setOpen((o) => !o)}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z" />
        </svg>
        <span>{lang.toUpperCase()}</span>
        <svg className="chev" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      {open && (
        <ul className="lang-list" role="listbox" aria-label={t.nav.language}>
          {LANGS.map((l) => (
            <li key={l} role="presentation">
              <button type="button" role="option" aria-selected={l === lang} className={l === lang ? "on" : ""} onClick={() => { setLang(l); setOpen(false); }}>
                <b>{l.toUpperCase()}</b> {LANG_NAMES[l]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function MobileLangs({ onPick }: { onPick: () => void }) {
  const { t, lang, setLang } = useI18n();
  return (
    <div className="menu-langs" role="group" aria-label={t.nav.language}>
      <span className="menu-langs-label">{t.nav.language}</span>
      <div className="menu-langs-row">
        {LANGS.map((l) => (
          <button key={l} type="button" aria-pressed={l === lang} className={l === lang ? "on" : ""} onClick={() => { setLang(l); onPick(); }}>
            {LANG_NAMES[l]}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Nav() {
  const { t } = useI18n();
  const full = useFullSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  const links = full
    ? [
        { href: "#servicos", label: t.nav.services },
        { href: "#setores", label: t.nav.sectors },
        { href: "#agendamento", label: t.nav.schedule },
        { href: "#para-quem", label: t.nav.audience },
        { href: "#faq", label: t.nav.faq },
      ]
    : [
        { href: "#servicos", label: t.nav.services },
        { href: "#setores", label: t.nav.sectors },
      ];

  return (
    <header className={`nav-wrap ${scrolled ? "scrolled" : ""}`}>
      <nav className="nav" aria-label="Principal">
        <a href="#topo" className="brand" aria-label="Automatize">
          <img src="/brand/automatize-horizontal-verde.svg" alt="Automatize" width="164" height="40" />
        </a>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.href}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
        <div className="nav-right">
          <LangMenu />
          <a className="btn btn-accent nav-cta" href={whatsappLink(t.hero.waMessage)} target="_blank" rel="noopener">
            {t.nav.cta}
          </a>
          <button
            type="button"
            className="burger"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span />
          </button>
        </div>
      </nav>
      <div id="menu-mobile" className={`menu-mobile ${open ? "open" : ""}`} hidden={!open}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
        <a className="btn btn-accent" href={whatsappLink(t.hero.waMessage)} target="_blank" rel="noopener" onClick={() => setOpen(false)}>
          {t.nav.cta}
        </a>
        <MobileLangs onPick={() => setOpen(false)} />
      </div>
    </header>
  );
}
