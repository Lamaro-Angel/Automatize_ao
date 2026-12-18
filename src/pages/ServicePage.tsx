import { useState } from "react";
import { useI18n } from "../i18n";
import { usdOf, withUsd } from "../lib/money";
import { whatsappLink, USD_RATE } from "../config";
import { Link } from "../router";
import { Img } from "../components/Img";
import { SERVICE_IMAGES } from "../serviceImages";
import { ServiceIcon } from "../components/serviceIcons";
import { Icon } from "../components/icons";
import { Cta } from "../components/CtaFooter";
import { FULL_SITE } from "../siteMode";

function MiniFaq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className={`faq-item ${isOpen ? "open" : ""}`}>
            <h3>
              <button type="button" aria-expanded={isOpen} aria-controls={`sfaq-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                <span>{it.q}</span><i aria-hidden="true" />
              </button>
            </h3>
            <div id={`sfaq-${i}`} role="region" className="faq-a"><div><p>{it.a}</p></div></div>
          </div>
        );
      })}
    </div>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const { t, lang } = useI18n();
  const u = t.pages.ui;
  const s = t.pages.services.find((x) => x.slug === slug);

  if (!s) {
    return (
      <header className="page-hero" data-theme="dark">
        <div className="wrap">
          <h1 className="display page-title">{u.detail.notFoundTitle}</h1>
          <p className="lead">{u.detail.notFoundText}</p>
          <p><Link className="btn btn-accent btn-lg" to={FULL_SITE ? "/produtos" : "/"}>{FULL_SITE ? u.detail.back : u.detail.breadcrumbHome}</Link></p>
        </div>
      </header>
    );
  }

  const soon = s.status === "production";
  const others = FULL_SITE ? t.pages.services.filter((x) => x.slug !== s.slug) : [];
  const pic = SERVICE_IMAGES[s.slug];
  const hasPlans = !!s.plans?.length;

  return (
    <>
      <header className="page-hero" data-theme="dark">
        <div className="wrap page-hero-grid">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to="/">{u.detail.breadcrumbHome}</Link><span>/</span>
              {FULL_SITE && <><Link to="/produtos">{u.detail.breadcrumbServices}</Link><span>/</span></>}
              <span aria-current="page">{s.name}</span>
            </nav>
            <p className="eyebrow"><span className={`tag ${soon ? "tag-soon-dark" : ""}`}>{soon ? u.production : u.available}</span></p>
            <h1 className="display page-title">{s.name}</h1>
            <p className="lead">{s.tagline}</p>
            <p className="page-intro">{s.intro}</p>
            {s.names && <p className="page-names"><ServiceIcon slug={s.slug} size={18} /> {s.names}</p>}
            {soon && (
              <p className="production-note" role="note">
                <Icon name="sparkle" size={20} />
                <span><strong>{u.detail.productionTitle}</strong> {u.detail.productionText}</span>
              </p>
            )}
            <div className="actions">
              <a className="btn btn-accent btn-lg" href={whatsappLink(s.waMessage)} target="_blank" rel="noopener">{u.detail.cta}</a>
              {hasPlans
                ? <a className="btn btn-ghost btn-lg" href="#precos">{u.detail.seePrices}</a>
                : <a className="btn btn-ghost btn-lg" href="#como-funciona">{u.detail.steps}</a>}
            </div>
          </div>
          <div className="page-visual">
            {pic ? (
              <figure className="page-photo">
                <Img name={pic.img} position={pic.pos} alt={pic.alt[lang]} eager sizes="(max-width: 960px) 90vw, 480px" />
                <span className="page-photo-badge" aria-hidden="true"><ServiceIcon slug={s.slug} size={26} /></span>
              </figure>
            ) : (
              <div className="visual-icon" aria-hidden="true"><ServiceIcon slug={s.slug} size={96} /></div>
            )}
          </div>
        </div>
      </header>

      <section className="section light" data-theme="light" aria-labelledby="benefits-title">
        <div className="wrap">
          <h2 id="benefits-title" className="h2 reveal">{u.detail.benefits}</h2>
          <ul className="benefit-grid">
            {s.benefits.map((b) => (
              <li key={b.title} className="benefit reveal">
                <span className="icon"><Icon name="check" size={22} /></span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="como-funciona" className="section light alt steps-section" data-theme="light" aria-labelledby="steps-title">
        <div className="wrap">
          <h2 id="steps-title" className="h2 reveal">{u.detail.steps}</h2>
          <ol className="step-list">
            {s.steps.map((st, i) => (
              <li key={st.title} className="step reveal">
                <span className="step-n">0{i + 1}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {hasPlans ? (
        <section id="precos" className="section light pricing-section" data-theme="light" aria-labelledby="plans-title">
          <div className="wrap">
            <h2 id="plans-title" className="h2 reveal">{u.detail.plans}</h2>
            <p className="lead reveal">{u.detail.plansText}</p>
            <div className="plans">
              {s.plans!.map((p) => (
                <article key={p.name} className={`plan reveal ${p.highlight ? "highlight" : ""}`}>
                  <h3>{p.name}</h3>
                  <p className="plan-price"><b>{p.price}</b> {p.unit && <small>{withUsd(p.unit, lang)}</small>}</p>
                {usdOf(p.price, lang) && <p className="plan-usd">{usdOf(p.price, lang)} {p.unit?.split(" · ")[0]}</p>}
                  <ul>{p.features.map((f) => <li key={f}><Icon name="check" size={18} />{f}</li>)}</ul>
                  <a className={`btn ${p.highlight ? "btn-accent" : "btn-primary"}`} href={whatsappLink(s.waMessage)} target="_blank" rel="noopener">{u.detail.quote}</a>
                </article>
              ))}
            </div>
            <p className="price-note">{u.priceNote.replace("{rate}", String(USD_RATE))}</p>
          </div>
        </section>
      ) : (
        <section id="proposta" className="section light" data-theme="light" aria-labelledby="quote-title">
          <div className="wrap">
            <div className="quote-box reveal">
              <div>
                <h2 id="quote-title" className="h2">{u.detail.quoteTitle}</h2>
                <p className="lead">{u.detail.quoteText}</p>
              </div>
              <a className="btn btn-accent btn-lg" href={whatsappLink(s.waMessage)} target="_blank" rel="noopener">{u.detail.quote}</a>
            </div>
          </div>
        </section>
      )}

      <section className="section light alt" data-theme="light" aria-labelledby="sfaq-title">
        <div className="wrap faq-grid">
          <h2 id="sfaq-title" className="h2 reveal">{u.detail.faq}</h2>
          <MiniFaq items={s.faq} />
        </div>
      </section>

      <section className="section light others" data-theme="light" aria-labelledby="others-title">
        <div className="wrap">
          <h2 id="others-title" className="h2 reveal">{u.detail.others}</h2>
          <ul className="others-list">
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={`/produtos/${o.slug}`}><span className="icon"><ServiceIcon slug={o.slug} size={22} /></span><span>{o.name}</span><Icon name="arrow" size={16} /></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Cta />
    </>
  );
}
