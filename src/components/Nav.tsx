import { useEffect, useState } from "react";
import { LANGS, useI18n } from "../i18n";
import { whatsappLink } from "../config";
import { useFullSite } from "../siteMode";

export function Nav() {
  const { t, lang, setLang } = useI18n();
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
    : [{ href: "#setores", label: t.nav.sectors }];

  return (
    <header className={`nav-wrap ${scrolled ? "scrolled" : ""}`}>
      <nav className="nav" aria-label="Principal">
        <a href="#topo" className="brand" aria-label="Automatize">
          <img src="/brand/automatize-ao-lado-simples-lilas.svg" alt="Automatize" width="168" height="36" />
        </a>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.href}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
        <div className="nav-right">
          <div className="lang" role="group" aria-label={t.nav.language}>
            {LANGS.map((l) => (
              <button key={l} type="button" className={l === lang ? "on" : ""} aria-pressed={l === lang} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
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
      </div>
    </header>
  );
}
