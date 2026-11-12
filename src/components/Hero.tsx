import { useEffect, useRef } from "react";
import { useI18n } from "../i18n";
import { whatsappLink } from "../config";
import { useFullSite } from "../siteMode";

function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return; // fica só a imagem
    const small = window.matchMedia?.("(max-width: 720px)").matches;
    v.src = small ? "/video/hero-640.mp4" : "/video/hero-1280.mp4";
    try {
      const p = v.play();
      if (p && typeof p.catch === "function") p.catch(() => { /* autoplay bloqueado: fica a imagem */ });
    } catch { /* navegador sem vídeo: fica a imagem */ }
  }, []);
  return (
    <video
      ref={ref}
      className="hero-video"
      poster="/video/hero-poster.webp"
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}

const Check = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path d="M8 12.5l2.6 2.6L16 9.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TRUST_ICONS = [
  <path key="a" d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />,
  <g key="b" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></g>,
  <g key="c" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></g>,
];

export function Hero() {
  const { t } = useI18n();
  const full = useFullSite();
  const c = t.chat;
  return (
    <section id="topo" className="hero" data-theme="dark">
      <div className="hero-media" aria-hidden="true">
        <HeroVideo />
        <div className="hero-shade" />
        <div className="float-card fc-1">
          <span className="dot" />
          <div>
            <strong>{c.card.title}</strong>
            <small>{c.card.when}</small>
          </div>
        </div>
        <div className="float-card fc-2">
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 22a2 2 0 002-2h-4a2 2 0 002 2zm6-6V11a6 6 0 10-12 0v5l-2 2v1h16v-1l-2-2z" fill="currentColor" /></svg>
          <div>
            <strong>{c.reminderTag}</strong>
            <small>{c.card.reminder}</small>
          </div>
        </div>
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-fade">{t.hero.eyebrow}</p>
          <h1 className="display hero-title">
            {t.hero.title.map((line, i) => (
              <span key={i}>
                <span className="line"><span className="line-in">
                  {i === t.hero.title.length - 1 ? <em>{line}</em> : line}
                </span></span>{" "}
              </span>
            ))}
          </h1>
          <p className="lead hero-fade">{t.hero.text}</p>
          <div className="actions hero-fade">
            <a className="btn btn-accent btn-lg" href={whatsappLink(t.hero.waMessage)} target="_blank" rel="noopener">{t.hero.primary}</a>
            <a className="btn btn-ghost btn-lg" href={full ? "#servicos" : "#setores"}>{full ? t.hero.secondary : t.hero.secondarySectors}</a>
          </div>
          <ul className="checks hero-fade">
            {t.hero.checks.map((x) => <li key={x}><Check />{x}</li>)}
          </ul>
        </div>
      </div>
      <div className="wrap trust-wrap">
        <ul className="trust">
          {t.hero.trust.map((x, i) => (
            <li key={x.title}>
              <span className="trust-icon"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">{TRUST_ICONS[i]}</svg></span>
              <div>
                <strong>{x.title}</strong>
                <span>{x.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
