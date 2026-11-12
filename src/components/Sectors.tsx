import { useRef, useState, type KeyboardEvent } from "react";
import { useI18n } from "../i18n";
import { whatsappLink } from "../config";
import { Img } from "./Img";
import { Icon } from "./icons";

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
          <div className="sector-photo">
            <Img name={`setor-${it.key}`} alt={it.alt} sizes="(max-width: 900px) 92vw, 46vw" />
            <div className="sector-chat" aria-hidden="true">
              <p className="sb in">{it.chat[0]}</p>
              <p className="sb out">{it.chat[1]}</p>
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
