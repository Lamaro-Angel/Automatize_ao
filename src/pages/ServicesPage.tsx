import { useI18n } from "../i18n";
import { PlanCards, PlanTable } from "../components/Pricing";
import { USD_RATE } from "../config";
import { Link } from "../router";
import { Services } from "../components/Services";
import { Cta } from "../components/CtaFooter";

export function ServicesPage() {
  const { t } = useI18n();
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
          <PlanCards plans={wa.plans!} waMessage={wa.waMessage} quote={u.detail.quote} />
          <p className="price-others reveal">{u.services.othersNote}</p>
          <p className="price-note">{u.priceNote.replace("{rate}", String(USD_RATE))}</p>
            <PlanTable plans={wa.plans!} />
        </div>
      </section>
      <Cta />
    </>
  );
}
