import { useI18n } from "../i18n";
import { usdOf, withUsd } from "../lib/money";
import { whatsappLink, USD_RATE } from "../config";
import { Link } from "../router";
import { Services } from "../components/Services";
import { Cta } from "../components/CtaFooter";
import { Icon } from "../components/icons";

export function ServicesPage() {
  const { t, lang } = useI18n();
  const u = t.pages.ui;
  const wa = t.pages.services.find((x) => x.slug === "whatsapp")!;
  return (
    <>
      <header className="page-hero" data-theme="dark">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">{u.detail.breadcrumbHome}</Link><span>/</span><span aria-current="page">{u.detail.breadcrumbServices}</span></nav>
          <p className="eyebrow">{u.services.eyebrow}</p>
          <h1 className="display page-title">{u.services.title}</h1>
          <p className="lead">{u.services.text}</p>
        </div>
      </header>
      <Services showVoiceApi showAllLink={false} showHead={false} />
      <section id="precos" className="section light alt pricing-section" data-theme="light" aria-labelledby="pricing-title">
        <div className="wrap">
          <p className="eyebrow reveal">{u.services.pricingEyebrow}</p>
          <h2 id="pricing-title" className="h2 reveal">{u.services.pricingTitle}</h2>
          <p className="lead reveal">{u.services.pricingText}</p>
          <div className="plans">
            {wa.plans!.map((p) => (
              <article key={p.name} className={`plan reveal ${p.highlight ? "highlight" : ""}`}>
                <h3>{p.name}</h3>
                <p className="plan-price"><b>{p.price}</b> {p.unit && <small>{withUsd(p.unit, lang)}</small>}</p>
                {usdOf(p.price, lang) && <p className="plan-usd">{usdOf(p.price, lang)} {p.unit?.split(" · ")[0]}</p>}
                <ul>{p.features.map((f) => <li key={f}><Icon name="check" size={18} />{f}</li>)}</ul>
                <a className={`btn ${p.highlight ? "btn-accent" : "btn-primary"}`} href={whatsappLink(wa.waMessage)} target="_blank" rel="noopener">{u.detail.quote}</a>
              </article>
            ))}
          </div>
          <p className="price-others reveal">{u.services.othersNote}</p>
          <p className="price-note">{u.priceNote.replace("{rate}", String(USD_RATE))}</p>
        </div>
      </section>
      <Cta />
    </>
  );
}
