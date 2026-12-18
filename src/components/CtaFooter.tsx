import { useI18n } from "../i18n";
import { SOCIAL_LINKS, WHATSAPP_NUMBER, whatsappLink } from "../config";
import { Link } from "../router";
import { FULL_SITE, PRODUCTS_PATH, VISIBLE_SERVICES } from "../siteMode";
import { SocialIcon } from "./serviceIcons";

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

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer" data-theme="dark">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <img src="/brand/automatize-horizontal-lima.svg" alt="Automatize" width="300" height="68" loading="lazy" />
          <p>{t.footer.tagline}</p>
          <ul className="socials" aria-label={t.pages.ui.social}>
            {SOCIAL_LINKS.map((l) => (
              <li key={l.name}>
                {l.url
                  ? <a href={l.url} target="_blank" rel="noopener" aria-label={l.label}><SocialIcon name={l.name} /></a>
                  : <span className="off" role="img" aria-label={`${l.label} (${t.pages.ui.soon})`} title={`${l.label} · ${t.pages.ui.soon}`}><SocialIcon name={l.name} /></span>}
              </li>
            ))}
            <li>
              <a href={whatsappLink(t.hero.waMessage)} target="_blank" rel="noopener" aria-label={t.nav.cta}><SocialIcon name="whatsapp" /></a>
            </li>
          </ul>
        </div>
        <div>
          <h4>{t.footer.nav}</h4>
          <ul>
            <li><Link to="/">{t.nav.home}</Link></li>
            <li><Link to={PRODUCTS_PATH}>{FULL_SITE ? t.nav.services : t.pages.services.find((x) => x.slug === "whatsapp")?.name}</Link></li>
            {FULL_SITE && <li><Link to="/como-funciona">{t.nav.how}</Link></li>}
            <li><Link to="/imagine">{t.nav.imagine}</Link></li>
            <li><Link to="/#setores">{t.nav.sectors}</Link></li>
            <li><Link to="/#faq">{t.nav.faq}</Link></li>
            <li><a href={whatsappLink(t.hero.waMessage)} target="_blank" rel="noopener">{t.nav.cta}</a></li>
          </ul>
        </div>
        <div>
          <h4>{t.footer.services}</h4>
          <ul>{t.pages.services.filter((sv) => FULL_SITE || VISIBLE_SERVICES.includes(sv.slug)).map((sv) => <li key={sv.slug}><Link to={`/produtos/${sv.slug}`}>{sv.name}</Link></li>)}</ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} Automatize. {t.footer.rights} <span className="footer-legal">· <Link to="/privacidade">{t.legal.privacy}</Link> · <Link to="/termos">{t.legal.terms}</Link></span></span>
        <span><a href="https://www.instagram.com/angel9amaro" target="_blank" rel="noopener">by Angel Amaro</a> · {t.footer.country}</span>
      </div>
    </footer>
  );
}
