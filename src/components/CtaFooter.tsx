import { useI18n } from "../i18n";
import { WHATSAPP_NUMBER, whatsappLink } from "../config";
import { useFullSite } from "../siteMode";

export function Cta() {
  const { t } = useI18n();
  return (
    <section id="contacto" className="cta" data-theme="dark" aria-labelledby="cta-title">
      <div className="wrap cta-grid">
        <div>
          <h2 id="cta-title" className="display h2-xl reveal">{t.cta.title}</h2>
          <p className="lead reveal">{t.cta.text}</p>
          {!WHATSAPP_NUMBER && <p className="note">{t.cta.noNumber}</p>}
        </div>
        <a className="cta-circle reveal magnetic" href={whatsappLink(t.cta.waMessage)} target="_blank" rel="noopener">
          <svg className="cta-ring" viewBox="0 0 200 200" aria-hidden="true">
            <defs><path id="ring" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" /></defs>
            <text><textPath href="#ring" textLength="508" lengthAdjust="spacing">AUTOMATIZE · WHATSAPP · AUTOMATIZE · WHATSAPP · </textPath></text>
          </svg>
          <span>{t.cta.button}</span>
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
      </div>
    </section>
  );
}

export function Footer({ page = "home" }: { page?: "home" | "waitlist" }) {
  const { t } = useI18n();
  const full = useFullSite();
  return (
    <footer className="footer" data-theme="dark">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <img src="/brand/automatize-horizontal-lima.svg" alt="Automatize" width="300" height="68" loading="lazy" />
          <p>{t.footer.tagline}</p>
        </div>
        <div>
          <h4>{t.footer.nav}</h4>
          <ul>
            {page === "waitlist" ? (
              <>
                <li><a href="/">{t.footer.home}</a></li>
                <li><a href="/#setores">{t.nav.sectors}</a></li>
                <li><a href={whatsappLink(t.hero.waMessage)} target="_blank" rel="noopener">{t.nav.cta}</a></li>
              </>
            ) : full ? (
              <>
                <li><a href="#servicos">{t.nav.services}</a></li>
                <li><a href="#setores">{t.nav.sectors}</a></li>
                <li><a href="#agendamento">{t.nav.schedule}</a></li>
                <li><a href="#para-quem">{t.nav.audience}</a></li>
                <li><a href="#faq">{t.nav.faq}</a></li>
              </>
            ) : (
              <>
                <li><a href="#topo">{t.footer.home}</a></li>
                <li><a href="#setores">{t.nav.sectors}</a></li>
                <li><a href="/lista-de-espera">{t.nav.waitlist}</a></li>
                <li><a href={whatsappLink(t.hero.waMessage)} target="_blank" rel="noopener">{t.nav.cta}</a></li>
              </>
            )}
          </ul>
        </div>
        <div>
          <h4>{t.footer.services}</h4>
          <ul>{t.footer.list.map((l) => <li key={l}>{l}</li>)}</ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} Automatize. {t.footer.rights}</span>
        <span>{t.footer.photos} · {t.footer.country}</span>
      </div>
    </footer>
  );
}
