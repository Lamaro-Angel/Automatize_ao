import { PRODUCTS_PATH } from "../siteMode";
import { useI18n } from "../i18n";
import { Link, useRouter } from "../router";
import { MESSENGER_URL, SOCIAL_LINKS, WHATSAPP_NUMBER, whatsappLink } from "../config";
import type { IconLink } from "./HeroLogo3D";
import { lazy, Suspense } from "react";

const HeroLogo3D = lazy(() => import("./HeroLogo3D"));
const FlatLogo = () => <div className="hero-3d-canvas"><img className="hero-3d-flat" src="/brand/automatize-simbolo-lima.svg" alt="" width="420" height="310" /></div>;

const Check = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path d="M8 12.5l2.6 2.6L16 9.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TRUST_ICONS = [
  <path key="a" d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />,
  <g key="b" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></g>,
  <g key="c" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></g>,
];

export function Hero() {
  const { t } = useI18n();
  const { navigate } = useRouter();
  const ch = t.hero.channels;
  const insta = SOCIAL_LINKS.find((l) => l.name === "instagram")?.url ?? "";
  const wa = whatsappLink(t.hero.waMessage);
  // Pela ordem dos ícones em órbita: WhatsApp, Messenger, Instagram, telefone, site.
  const links: (IconLink | null)[] = [
    wa.startsWith("http") ? { href: wa, label: ch.whatsapp } : null,
    MESSENGER_URL ? { href: MESSENGER_URL, label: ch.messenger } : null,
    insta ? { href: insta, label: ch.instagram } : null,
    WHATSAPP_NUMBER ? { href: `tel:+${WHATSAPP_NUMBER}`, label: ch.phone } : null,
    { href: "/produtos/sites-profissionais", label: ch.site },
  ];
  const open = (l: IconLink) => {
    if (l.href.startsWith("/")) navigate(l.href);
    else if (l.href.startsWith("tel:")) window.location.href = l.href;
    else window.open(l.href, "_blank", "noopener");
  };
  return (
    <section id="topo" className="hero" data-theme="dark">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-fade">{t.hero.eyebrow}</p>
          <h1 className="display hero-title">
            {t.hero.title.map((line, i) => (
              <span key={i}>
                <span className="line"><span className="line-in">
                  {i === t.hero.title.length - 1 ? <em>{line}</em> : line}
                </span></span>{" "}
              </span>
            ))}
          </h1>
          <p className="lead hero-fade">{t.hero.text}</p>
          <div className="actions hero-fade">
            <a className="btn btn-accent btn-lg" href="#reservar">{t.hero.primary}</a>
            <Link className="btn btn-ghost btn-lg" to={PRODUCTS_PATH}>{t.hero.secondary}</Link>
          </div>
          <ul className="checks hero-fade">
            {t.hero.checks.map((x) => <li key={x}><Check />{x}</li>)}
          </ul>
        </div>
        <div className="hero-visual hero-3d">
          <Suspense fallback={<FlatLogo />}>
            <HeroLogo3D links={links} onOpen={open} />
          </Suspense>
          <ul className="sr-only" aria-label={ch.title}>
            {links.filter((l): l is IconLink => !!l).map((l) => (
              <li key={l.href}>{l.href.startsWith("/") ? <Link to={l.href}>{l.label}</Link> : <a href={l.href} target={l.href.startsWith("tel:") ? undefined : "_blank"} rel="noopener">{l.label}</a>}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap trust-wrap">
        <ul className="trust">
          {t.hero.trust.map((x, i) => (
            <li key={x.title}>
              <span className="trust-icon"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">{TRUST_ICONS[i]}</svg></span>
              <div>
                <strong>{x.title}</strong>
                <span>{x.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
