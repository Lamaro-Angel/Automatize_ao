import { useI18n } from "../i18n";
import { useStickyProgress } from "../hooks/useStickyProgress";

export function How() {
  const { t } = useI18n();
  const ref = useStickyProgress<HTMLElement>();
  const n = t.how.steps.length;
  return (
    <section ref={ref} className="how" data-theme="dark" style={{ ["--n" as string]: n }} aria-labelledby="how-title">
      <div className="how-sticky">
        <div className="wrap how-head">
          <p className="eyebrow">{t.how.eyebrow}</p>
          <h2 id="how-title" className="h2">{t.how.title}</h2>
        </div>
        <div className="how-rail">
          <ol className="how-track">
            {t.how.steps.map((s) => (
              <li key={s.n} className="how-card">
                <span className="how-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="wrap">
          <div className="how-progress" aria-hidden="true"><span /></div>
        </div>
      </div>
    </section>
  );
}
