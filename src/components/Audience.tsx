import { useI18n } from "../i18n";
import { Carousel } from "./Carousel";

export function Audience() {
  const { t } = useI18n();
  const a = t.audience;
  return (
    <section id="para-quem" className="section lilac" data-theme="lilac" aria-labelledby="aud-title">
      <div className="wrap">
        <p className="eyebrow reveal">{a.eyebrow}</p>
        <h2 id="aud-title" className="h2 reveal">{a.title}</h2>
      </div>
      <div className="wrap wide">
        <Carousel label={a.title} prev={t.services.prev} next={t.services.next}>
          {a.items.map((it, i) => (
            <article key={it.title} className="slide audience-card">
              <span className="aud-n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              <ul>
                {it.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
