import { useI18n } from "../i18n";
import { whatsappLink } from "../config";
import { ChatMock } from "./ChatMock";

export function Hero() {
  const { t } = useI18n();
  return (
    <section id="topo" className="hero" data-theme="dark">
      <div className="glow glow-a" aria-hidden="true" />
      <div className="glow glow-b" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow reveal">{t.hero.eyebrow}</p>
          <h1 className="display">
            {t.hero.title.map((line, i) => (
              <span key={i}>
                <span className="line reveal" style={{ transitionDelay: `${i * 90}ms` }}>
                  {i === t.hero.title.length - 1 ? <em>{line}</em> : line}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="lead reveal" style={{ transitionDelay: "300ms" }}>{t.hero.text}</p>
          <div className="actions reveal" style={{ transitionDelay: "380ms" }}>
            <a className="btn btn-accent btn-lg" href={whatsappLink(t.hero.waMessage)} target="_blank" rel="noopener">{t.hero.primary}</a>
            <a className="btn btn-ghost btn-lg" href="#servicos">{t.hero.secondary}</a>
          </div>
        </div>
        <ChatMock />
      </div>
    </section>
  );
}
