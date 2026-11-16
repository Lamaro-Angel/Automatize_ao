import { useRef, useState, type KeyboardEvent } from "react";
import { useI18n } from "../i18n";
import { whatsappLink } from "../config";
import { Img } from "./Img";
import { Icon } from "./icons";

function WaTicks() {
  return (
    <svg viewBox="0 0 18 11" width="16" height="10" aria-hidden="true" fill="none" stroke="#2fa8e6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 6l3 3 6-7.5" /><path d="M7 7.5l1.5 1.5 6-7.5" />
    </svg>
  );
}

/** "Por setor": o que o agente faz em cada tipo de negócio (separadores acessíveis). */
export function Sectors() {
  const { t } = useI18n();
  const s = t.sectors;
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const it = s.items[active];

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = s.items.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (active + 1) % n;
    else if (e.key === "ArrowLeft") next = (active - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="setores" className="section light sectors" data-theme="light" aria-labelledby="sec-title">
      <div className="wrap">
        <div className="sectors-head">
          <div>
            <p className="eyebrow reveal">{s.eyebrow}</p>
            <h2 id="sec-title" className="h2 reveal">{s.title}</h2>
          </div>
          <p className="lead reveal">{s.text}</p>
        </div>

        <div className="sector-tabs reveal" role="tablist" aria-label={s.eyebrow} onKeyDown={onKey}>
          {s.items.map((x, i) => (
            <button
              key={x.key}
              ref={(el) => { tabs.current[i] = el; }}
              id={`tab-${x.key}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls="sector-panel"
              tabIndex={i === active ? 0 : -1}
              className={i === active ? "on" : ""}
              onClick={() => setActive(i)}
            >
              <Icon name={x.key} size={20} />
              <span>{x.tab}</span>
            </button>
          ))}
        </div>

        <div id="sector-panel" className="sector-panel" role="tabpanel" aria-labelledby={`tab-${it.key}`} key={it.key}>
          <div className="wa">
            <div className="wa-head" aria-hidden="true">
              <Img name={`setor-${it.key}`} alt="" className="wa-avatar" sizes="64px" />
              <div>
                <strong>Margarida Matias</strong>
                <small>online</small>
              </div>
            </div>
            <div className="wa-body">
              <span className="wa-day" aria-hidden="true">{s.today}</span>
              <p className="wa-b in" aria-hidden="true">{it.chat[0]}<time>10:42</time></p>
              <p className="wa-b out" aria-hidden="true">{it.chat[1]}<time>10:42 <WaTicks /></time></p>
              <figure className="wa-b in wa-photo">
                <Img name={`setor-${it.key}`} alt={it.alt} sizes="(max-width: 900px) 70vw, 28vw" />
                <time>10:43</time>
              </figure>
            </div>
          </div>
          <div className="sector-copy">
            <span className="sector-badge"><Icon name={it.key} size={18} /> {it.name}</span>
            <h3>{it.role}</h3>
            <p>{it.text}</p>
            <ul className="sector-tasks">
              {it.tasks.map((task) => (
                <li key={task}><Icon name="check" size={20} />{task}</li>
              ))}
            </ul>
            <a className="btn btn-primary" href={whatsappLink(s.waMessage.replace("{setor}", it.name))} target="_blank" rel="noopener">
              {s.cta} <Icon name="arrow" size={18} />
            </a>
          </div>
        </div>
        <p className="sector-more reveal">{s.more}</p>
      </div>
    </section>
  );
}
