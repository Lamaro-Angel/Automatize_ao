import { useI18n } from "../i18n";
import { usdOf } from "../lib/money";
import { whatsappLink } from "../config";
import { Link } from "../router";
import { ServiceIcon } from "./serviceIcons";
import { Icon } from "./icons";
import { Img } from "./Img";
import { SERVICE_IMAGES } from "../serviceImages";
import type { ServicePage } from "../i18n/pages.types";

export function ServiceCard({ s, flagship }: { s: ServicePage; flagship?: boolean }) {
  const { t, lang } = useI18n();
  const u = t.pages.ui;
  const soon = s.status === "production";
  const pic = SERVICE_IMAGES[s.slug];
  return (
    <Link to={`/produtos/${s.slug}`} className={`service reveal ${soon ? "soon" : ""} ${flagship ? "flagship" : ""}`} aria-label={`${s.name}. ${u.details}`}>
      {pic && <div className="service-img"><Img name={pic.img} position={pic.pos} alt={pic.alt[lang]} sizes="(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 360px" /></div>}
      <div className="service-top">
        <span className="icon"><ServiceIcon slug={s.slug} /></span>
        <span className={`tag ${soon ? "tag-soon" : ""}`}>{flagship ? u.flagship : soon ? u.production : u.available}</span>
      </div>
      <h3>{s.name}</h3>
      <p>{s.tagline}</p>
      {s.names && <p className="service-names"><span>{t.services.namesLabel}</span> {s.names}</p>}
      <div className="service-foot">
        {s.priceFrom
          ? <span className="service-price"><small>{u.from}</small> {s.priceFrom} <small>{s.priceUnit} · {usdOf(s.priceFrom, lang)}</small></span>
          : <span className="service-price service-quote">{u.custom}</span>}
        <span className="service-more">{u.details} <Icon name="arrow" size={16} /></span>
      </div>
    </Link>
  );
}

/** Todos os serviços, cada um com a sua página. `showVoiceApi` junta o bloco em destaque da API de voz. */
export function Services({ showVoiceApi = false, showAllLink = true, showHead = true }: { showVoiceApi?: boolean; showAllLink?: boolean; showHead?: boolean }) {
  const { t } = useI18n();
  const s = t.services;
  const v = s.voiceApi;
  return (
    <section id="servicos" className="section light" data-theme="light" aria-labelledby={showHead ? "serv-title" : undefined} aria-label={showHead ? undefined : s.eyebrow}>
      <div className="wrap">
        {showHead && (
          <>
            <p className="eyebrow reveal">{s.eyebrow}</p>
            <h2 id="serv-title" className="h2 reveal">{s.title}</h2>
            <p className="lead reveal">{s.text}</p>
          </>
        )}

        {showVoiceApi && (
          <article className="voice-api reveal" aria-labelledby="voice-api-title">
            <div className="voice-api-copy">
              <p className="voice-api-eyebrow">{v.eyebrow} <span className="tag">{v.tag}</span></p>
              <h3 id="voice-api-title">{v.title}</h3>
              <p>{v.text}</p>
              <div className="voice-api-actions">
                <Link className="btn btn-accent" to="/produtos/api-de-voz">{t.pages.ui.details}</Link>
                <a className="btn btn-ghost" href={whatsappLink(v.waMessage)} target="_blank" rel="noopener">{v.cta}</a>
              </div>
            </div>
            <ul className="voice-api-points">
              {v.points.map((p) => (
                <li key={p}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  {p}
                </li>
              ))}
            </ul>
          </article>
        )}

        <div className="services-grid">
          {t.pages.services.map((sv, i) => <ServiceCard key={sv.slug} s={sv} flagship={i === 0} />)}
        </div>
        {showAllLink && (
          <p className="services-all reveal"><Link className="btn btn-primary" to="/produtos">{t.pages.ui.detail.back} <Icon name="arrow" size={18} /></Link></p>
        )}
      </div>
    </section>
  );
}
