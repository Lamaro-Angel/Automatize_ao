import { useEffect, useState } from "react";
import { useI18n } from "../i18n";
import { imagine } from "../i18n/imagine";
import { whatsappLink } from "../config";
import { Link } from "../router";
import { Img } from "../components/Img";
import { Icon } from "../components/icons";

/** Imagine: workshops e formações da Automatize. */
export function ImaginePage() {
  const { t, lang } = useI18n();
  const x = imagine[lang];
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    document.title = `${x.title} | Automatize`;
    return () => { document.title = t.meta.title; };
  }, [x.title, t.meta.title]);

  return (
    <>
      <header className="page-hero im-hero" data-theme="dark">
        <div className="wrap page-hero-grid">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">{t.pages.ui.detail.breadcrumbHome}</Link><span>/</span><span aria-current="page">{x.crumb}</span></nav>
            <p className="eyebrow">{x.eyebrow}</p>
            <h1 className="display page-title im-title">{x.title}</h1>
            <p className="lead">{x.lead}</p>
            <p className="page-intro">{x.intro}</p>
            <div className="actions">
              <a className="btn btn-accent btn-lg" href={whatsappLink(x.waMessage)} target="_blank" rel="noopener">{x.cta}</a>
              <a className="btn btn-ghost btn-lg" href="#temas">{x.secondary}</a>
            </div>
          </div>
          <div className="page-visual">
            <figure className="page-photo">
              <Img name="setor-ensino" alt={x.imageAlt} eager sizes="(max-width: 960px) 90vw, 480px" />
              <span className="page-photo-badge" aria-hidden="true"><Icon name="sparkle" size={26} /></span>
            </figure>
          </div>
        </div>
      </header>

      <section className="section light" data-theme="light" aria-labelledby="im-formats">
        <div className="wrap">
          <p className="eyebrow reveal">{x.formats.eyebrow}</p>
          <h2 id="im-formats" className="h2 reveal">{x.formats.title}</h2>
          <div className="im-formats">
            {x.formats.items.map((f) => (
              <article key={f.name} className="audience-card im-format reveal">
                <span className="tag">{f.tag}</span>
                <h3>{f.name}</h3>
                <p>{f.text}</p>
                <ul>{f.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="temas" className="section light alt" data-theme="light" aria-labelledby="im-topics">
        <div className="wrap">
          <p className="eyebrow reveal">{x.topics.eyebrow}</p>
          <h2 id="im-topics" className="h2 reveal">{x.topics.title}</h2>
          <ul className="benefit-grid im-topics">
            {x.topics.items.map((it) => (
              <li key={it.title} className="benefit reveal">
                <span className="icon"><Icon name={it.icon} size={22} /></span>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section dark im-audience" data-theme="dark" aria-labelledby="im-aud">
        <div className="wrap im-aud-grid">
          <div>
            <p className="eyebrow reveal">{x.audience.eyebrow}</p>
            <h2 id="im-aud" className="h2 reveal">{x.audience.title}</h2>
            <p className="lead reveal">{x.audience.text}</p>
          </div>
          <ul className="im-aud-list">
            {x.audience.items.map((a) => <li key={a} className="reveal"><Icon name="check" size={20} />{a}</li>)}
          </ul>
        </div>
      </section>

      <section className="section light alt steps-section" data-theme="light" aria-labelledby="im-steps">
        <div className="wrap">
          <p className="eyebrow reveal">{x.steps.eyebrow}</p>
          <h2 id="im-steps" className="h2 reveal">{x.steps.title}</h2>
          <ol className="step-list">
            {x.steps.items.map((st, i) => (
              <li key={st.title} className="step reveal">
                <span className="step-n">0{i + 1}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section light" data-theme="light" aria-labelledby="im-faq">
        <div className="wrap faq-grid">
          <div><h2 id="im-faq" className="h2 reveal">{x.faq.title}</h2></div>
          <div className="faq-list">
            {x.faq.items.map((it, i) => {
              const isOpen = open === i;
              return (
                <div key={it.q} className={`faq-item ${isOpen ? "open" : ""}`}>
                  <h3>
                    <button type="button" aria-expanded={isOpen} aria-controls={`im-faq-${i}`} id={`im-faq-b-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                      <span>{it.q}</span>
                      <i aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={`im-faq-${i}`} role="region" aria-labelledby={`im-faq-b-${i}`} className="faq-a">
                    <div><p>{it.a}</p></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section im-final" data-theme="dark" aria-labelledby="im-final">
        <div className="wrap im-final-inner">
          <h2 id="im-final" className="display reveal">{x.final.title}</h2>
          <p className="lead reveal">{x.final.text}</p>
          <a className="btn btn-accent btn-lg reveal" href={whatsappLink(x.waMessage)} target="_blank" rel="noopener">{x.cta}</a>
        </div>
      </section>
    </>
  );
}
