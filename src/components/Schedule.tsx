import { useI18n } from "../i18n";
import { whatsappLink } from "../config";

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
        <ul className="feature-list">
          {s.features.map((f, i) => (
            <li key={f.title} className="feature reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="feature-n">{String(i + 1).padStart(2, "0")}</span>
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
