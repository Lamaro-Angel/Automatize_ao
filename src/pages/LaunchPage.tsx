import { useEffect } from "react";
import { Countdown } from "../components/Countdown";

export { LAUNCH_AT, remaining } from "../components/Countdown";

/** Página isolada: imagem de fundo e contagem decrescente até 05.02.2027, 00h00 em Luanda (UTC+1).
 *  Sem texto por enquanto. Não aparece nos menus nem no Google. */
export function LaunchPage() {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => { meta.remove(); };
  }, []);

  return (
    <main className="launch" id="conteudo">
      <img className="launch-bg" src="/img/hero-energia-1200.webp" srcSet="/img/hero-energia-640.webp 640w, /img/hero-energia-1200.webp 1200w" sizes="100vw" alt="" />
      <div className="launch-shade" aria-hidden="true" />
      <Countdown className="launch-timer" />
    </main>
  );
}
