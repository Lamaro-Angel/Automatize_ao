import { useI18n } from "../i18n";
import { whatsappLink } from "../config";
import { Img } from "./Img";
import { Icon } from "./icons";

const FEATURE_ICONS = ["calendar", "bell", "refresh", "team"];

export function Schedule() {
  const { t } = useI18n();
  const s = t.schedule;
  return (
    <section id="agendamento" className="section dark" data-theme="dark" aria-labelledby="sch-title">
      <div className="wrap schedule-grid">
        <div className="schedule-copy">
          <p className="eyebrow reveal">{s.eyebrow}</p>
          <h2 id="sch-title" className="h2 reveal">{s.title}</h2>
          <p className="lead reveal">{s.text}</p>
          <a className="btn btn-accent btn-lg reveal" href={whatsappLink(s.waMessage)} target="_blank" rel="noopener">{s.cta}</a>
        </div>
        <div className="schedule-visual">
          <div className="schedule-photo clip-reveal">
            <Img name="lembrete-mulher-telemovel" alt="" sizes="(max-width: 960px) 90vw, 40vw" />
          </div>
          <div className="notif" aria-hidden="true">
            <span className="notif-icon">
              <svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2z" fill="currentColor" /></svg>
            </span>
            <div>
              <small>{s.notif.app} · {s.notif.title}</small>
              <p>{s.notif.text}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap">
        <ul className="feature-list">
          {s.features.map((f, i) => (
            <li key={f.title} className="feature reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="feature-icon"><Icon name={FEATURE_ICONS[i]} size={22} /></span>
              <div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
