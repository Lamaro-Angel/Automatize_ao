import { useI18n } from "../i18n";
import { Carousel } from "./Carousel";

const ICONS = [
  <path key="a" d="M4 5h16v11H9l-5 4V5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />,
  <g key="b" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></g>,
  <g key="c" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="8" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /><path d="M13 17h8" /></g>,
  <g key="d" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 3a3 3 0 00-3 3v5a3 3 0 006 0V6a3 3 0 00-3-3zM5 11a7 7 0 0014 0M12 18v3" /></g>,
  <g key="e" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" /></g>,
  <g key="f" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="8" /><path d="M8.5 13.5c1 1.5 2.2 2 3.5 2s2.5-.5 3.5-2M9 9.5h.01M15 9.5h.01" /></g>,
];

export function Services() {
  const { t } = useI18n();
  const s = t.services;
  return (
    <section id="servicos" className="section light" data-theme="light" aria-labelledby="serv-title">
      <div className="wrap">
        <p className="eyebrow reveal">{s.eyebrow}</p>
        <h2 id="serv-title" className="h2 reveal">{s.title}</h2>
      </div>
      <div className="wrap wide">
        <Carousel label={s.title} prev={s.prev} next={s.next} hint={s.hint}>
          {s.items.map((it, i) => (
            <article key={it.title} className={`slide service ${i >= 3 ? "soon" : ""}`}>
              <div className="service-top">
                <span className="icon"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">{ICONS[i]}</svg></span>
                <span className={`tag ${i >= 3 ? "tag-soon" : ""}`}>{it.tag}</span>
              </div>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
