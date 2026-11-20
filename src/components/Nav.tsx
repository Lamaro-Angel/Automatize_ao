import { useEffect, useRef, useState } from "react";
import { LANGS, useI18n } from "../i18n";
import { whatsappLink } from "../config";
import { Link, useRouter } from "../router";
import { SERVICE_IMAGES } from "../serviceImages";

const Chevron = () => (
  <svg className="chev" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
);

/** "Serviços" com seta: abre a lista de todos os serviços, cada um com a sua foto. */
function ServicesMenu({ active }: { active: boolean }) {
  const { t } = useI18n();
  const { path } = useRouter();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLLIElement>(null);
  const closeT = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const byHover = useRef(false);
  const hoverOpen = () => { clearTimeout(closeT.current); if (!open) byHover.current = true; setOpen(true); };
  // Um clique logo a seguir ao passar o rato não fecha o menu que acabou de abrir.
  const onClick = () => { if (byHover.current) { byHover.current = false; setOpen(true); } else setOpen((o) => !o); };
  const hoverClose = () => { byHover.current = false; closeT.current = setTimeout(() => setOpen(false), 180); };

  return (
    <li className="nav-drop" ref={box} onMouseEnter={hoverOpen} onMouseLeave={hoverClose}>
      <button type="button" className={`nav-drop-btn ${active ? "is-active" : ""}`} aria-expanded={open} aria-controls="menu-servicos" onClick={onClick}>
        {t.nav.services} <Chevron />
      </button>
      <div id="menu-servicos" className={`nav-panel ${open ? "open" : ""}`} hidden={!open}>
        <ul>
          {t.pages.services.map((sv) => {
            const pic = SERVICE_IMAGES[sv.slug];
            return (
              <li key={sv.slug}>
                <Link to={`/servicos/${sv.slug}`} className="nav-svc">
                  {pic && <img src={`/img/${pic.img}-640.webp`} alt="" width="64" height="64" loading="lazy" decoding="async" />}
                  <span>
                    <strong>{sv.name}</strong>
                    <small>{sv.tagline}</small>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link to="/servicos" className="nav-panel-all">{t.pages.ui.detail.back} →</Link>
      </div>
    </li>
  );
}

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
  const { path } = useRouter();
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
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

  const links = [
    { to: "/", label: t.nav.home },
    { to: "/servicos", label: t.nav.services },
    { to: "/como-funciona", label: t.nav.how },
    { to: "/#setores", label: t.nav.sectors },
    { to: "/#faq", label: t.nav.faq },
  ];
  const isActive = (to: string) => (to === "/" ? path === "/" : !to.includes("#") && path.startsWith(to));

  return (
    <header className={`nav-wrap ${scrolled ? "scrolled" : ""}`}>
      <nav className="nav" aria-label="Principal">
        <Link to="/" className="brand" aria-label="Automatize">
          <img src="/brand/automatize-horizontal-verde.svg" alt="Automatize" width="164" height="40" />
        </Link>
        <ul className="nav-links">
          {links.map((l) => l.to === "/servicos"
            ? <ServicesMenu key={l.to} active={isActive(l.to)} />
            : <li key={l.to}><Link to={l.to} aria-current={isActive(l.to) ? "page" : undefined}>{l.label}</Link></li>)}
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
        {links.map((l) => l.to === "/servicos" ? (
          <div key={l.to} className={`menu-svc ${svcOpen ? "open" : ""}`}>
            <button type="button" className="menu-svc-btn" aria-expanded={svcOpen} aria-controls="menu-svc-list" onClick={() => setSvcOpen((o) => !o)}>
              {l.label} <Chevron />
            </button>
            <div id="menu-svc-list" className="menu-svc-list" hidden={!svcOpen}>
              {t.pages.services.map((sv) => (
                <Link key={sv.slug} to={`/servicos/${sv.slug}`} onClick={() => setOpen(false)}>{sv.name}</Link>
              ))}
              <Link to="/servicos" className="menu-svc-all" onClick={() => setOpen(false)}>{t.pages.ui.detail.back} →</Link>
            </div>
          </div>
        ) : (
          <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
        <a className="btn btn-accent" href={whatsappLink(t.hero.waMessage)} target="_blank" rel="noopener" onClick={() => setOpen(false)}>
          {t.nav.cta}
        </a>
        <MobileLangs onPick={() => setOpen(false)} />
      </div>
    </header>
  );
}
