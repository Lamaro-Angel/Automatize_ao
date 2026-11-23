import { useEffect } from "react";
import { useI18n } from "../i18n";
import { imagine } from "../i18n/imagine";
import { whatsappLink } from "../config";
import { Countdown } from "../components/Countdown";
import { askAssistant } from "../components/ChatWidget";

/** Imagine: por agora só a imagem, os dois botões e a contagem até 05.02.2027. */
export function ImaginePage() {
  const { t, lang } = useI18n();
  const x = imagine[lang];

  useEffect(() => {
    document.title = `${x.title} | Automatize`;
    return () => { document.title = t.meta.title; };
  }, [x.title, t.meta.title]);

  return (
    <section className="im-stage" data-theme="dark" aria-labelledby="im-title">
      <img className="im-bg" src="/img/imagine-1200.webp" srcSet="/img/imagine-640.webp 640w, /img/imagine-1200.webp 1200w, /img/imagine-1672.webp 1672w" sizes="100vw" alt="" />
      <div className="im-tint" aria-hidden="true" />
      <h1 id="im-title" className="sr-only">{x.title}</h1>
      <div className="im-actions">
        <button type="button" className="btn btn-ghost btn-lg" onClick={() => askAssistant(x.ask)}>{x.more}</button>
        <a className="btn btn-accent btn-lg" href={whatsappLink(x.waMessage)} target="_blank" rel="noopener">{x.join}</a>
      </div>
      <Countdown className="im-timer" labels={x.timer} />
    </section>
  );
}
