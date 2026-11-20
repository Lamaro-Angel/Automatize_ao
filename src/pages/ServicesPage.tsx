import { useI18n } from "../i18n";
import { whatsappLink } from "../config";
import { Link } from "../router";
import { Services } from "../components/Services";
import { Cta } from "../components/CtaFooter";

export function ServicesPage() {
  const { t } = useI18n();
  const u = t.pages.ui;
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
          <div className="price-table reveal" role="table" aria-label={u.services.pricingEyebrow}>
            {t.pages.services.map((s) => (
              <div className="price-row" role="row" key={s.slug}>
                <Link role="cell" className="price-name" to={`/servicos/${s.slug}`}>
                  {s.name}
                  <small className={s.status === "production" ? "soon" : ""}>{s.status === "production" ? u.production : u.available}</small>
                </Link>
                <span role="cell" className="price-value"><small>{u.from}</small> <b>{s.priceFrom}</b> <small>{s.priceUnit}</small></span>
                <a role="cell" className="price-link" href={whatsappLink(s.waMessage)} target="_blank" rel="noopener">{u.detail.quote}</a>
              </div>
            ))}
          </div>
          <p className="price-note">{u.priceNote}</p>
        </div>
      </section>
      <Cta />
    </>
  );
}
