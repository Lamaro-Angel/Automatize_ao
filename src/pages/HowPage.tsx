import { useI18n } from "../i18n";
import { whatsappLink } from "../config";
import { Link } from "../router";
import { ChatSim } from "../components/ChatSim";
import { Icon } from "../components/icons";
import { Cta } from "../components/CtaFooter";

const STEP_ICONS = ["chat", "sparkle", "calendar", "bell"];

export function HowPage() {
  const { t } = useI18n();
  const h = t.pages.ui.how;
  const demo = t.pages.services[0].chat!;
  return (
    <>
      <header className="page-hero" data-theme="dark">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">{t.pages.ui.detail.breadcrumbHome}</Link><span>/</span><span aria-current="page">{t.nav.how}</span></nav>
          <p className="eyebrow">{h.eyebrow}</p>
          <h1 className="display page-title">{h.title}</h1>
          <p className="lead">{h.text}</p>
        </div>
      </header>
      <section className="section light" data-theme="light" aria-labelledby="steps-title">
        <div className="wrap">
          <p className="eyebrow reveal">{h.stepsEyebrow}</p>
          <h2 id="steps-title" className="h2 reveal">{h.stepsTitle}</h2>
          <ol className="timeline">
            {t.how.steps.map((st, i) => (
              <li key={st.n} className="timeline-step reveal">
                <span className="timeline-dot"><Icon name={STEP_ICONS[i]} size={24} /></span>
                <div>
                  <span className="step-n">{st.n}</span>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section light alt" data-theme="light" aria-labelledby="demo-title">
        <div className="wrap how-demo">
          <div>
            <p className="eyebrow reveal">{h.demoEyebrow}</p>
            <h2 id="demo-title" className="h2 reveal">{h.demoTitle}</h2>
            <p className="lead reveal">{h.demoText}</p>
          </div>
          <div className="reveal"><ChatSim title={demo.title} status={demo.status} messages={demo.messages} /></div>
        </div>
      </section>
      <section className="section light" data-theme="light" aria-labelledby="detail-title">
        <div className="wrap">
          <p className="eyebrow reveal">{h.detailEyebrow}</p>
          <h2 id="detail-title" className="h2 reveal">{h.detailTitle}</h2>
          <ul className="benefit-grid four">
            {h.details.map((d) => (
              <li key={d.title} className="benefit reveal">
                <span className="icon"><Icon name="check" size={22} /></span>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </li>
            ))}
          </ul>
          <p className="how-actions reveal">
            <a className="btn btn-primary btn-lg" href={whatsappLink(t.hero.waMessage)} target="_blank" rel="noopener">{h.ctaButton}</a>
            <Link className="btn btn-outline btn-lg" to="/servicos">{h.servicesButton}</Link>
          </p>
        </div>
      </section>
      <Cta />
    </>
  );
}
