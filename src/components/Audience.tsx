import { useI18n } from "../i18n";
import { Img } from "./Img";

const PHOTOS = ["empresa-escritorio", "pme-loja-balcao", "particular-talho"];

export function Audience() {
  const { t } = useI18n();
  const a = t.audience;
  return (
    <section id="para-quem" className="section lilac" data-theme="lilac" aria-labelledby="aud-title">
      <div className="wrap">
        <p className="eyebrow reveal">{a.eyebrow}</p>
        <h2 id="aud-title" className="h2 reveal">{a.title}</h2>
        <div className="stack">
          {a.items.map((it, i) => (
            <article key={it.title} className="stack-card" style={{ ["--i" as string]: i }}>
              <div className="stack-inner">
                <div className="stack-copy">
                  <span className="aud-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                  <ul>
                    {it.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
                <div className="stack-photo">
                  <Img name={PHOTOS[i]} alt="" sizes="(max-width: 860px) 90vw, 45vw" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
