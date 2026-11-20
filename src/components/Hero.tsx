import { useI18n } from "../i18n";
import { Link } from "../router";
import { Img } from "./Img";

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
  const c = t.chat;
  return (
    <section id="topo" className="hero" data-theme="dark">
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
            <a className="btn btn-accent btn-lg" href="#reservar">{t.hero.primary}</a>
            <Link className="btn btn-ghost btn-lg" to="/servicos">{t.hero.secondary}</Link>
          </div>
          <ul className="checks hero-fade">
            {t.hero.checks.map((x) => <li key={x}><Check />{x}</li>)}
          </ul>
        </div>
        <figure className="hero-visual">
          <Img name="mercado-vendedora" alt={t.hero.imageAlt} eager sizes="(max-width: 960px) 92vw, 520px" />
          <div className="float-card fc-1">
            <span className="dot" />
            <div><strong>{c.card.title}</strong><small>{c.card.when}</small></div>
          </div>
          <div className="float-card fc-2">
            <span className="dot" />
            <div><strong>{c.card.reminder}</strong><small>{t.chat.reminderTag}</small></div>
          </div>
        </figure>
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
