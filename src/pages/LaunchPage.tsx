import { useEffect, useState } from "react";

/** Página isolada: imagem de fundo e contagem decrescente até 05.02.2027, 00h00 em Luanda (UTC+1).
 *  Sem texto por enquanto. Não aparece nos menus nem no Google. */
export const LAUNCH_AT = Date.UTC(2027, 1, 4, 23, 0, 0);

export function remaining(now: number, target = LAUNCH_AT) {
  const ms = Math.max(0, target - now);
  const s = Math.floor(ms / 1000);
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

const pad = (n: number) => String(n).padStart(2, "0");

export function LaunchPage() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => { window.clearInterval(id); meta.remove(); };
  }, []);

  const r = remaining(now);
  const units: [string, string][] = [
    [String(r.d), "dias"],
    [pad(r.h), "horas"],
    [pad(r.m), "min"],
    [pad(r.s), "seg"],
  ];

  return (
    <main className="launch" id="conteudo">
      <img className="launch-bg" src="/img/hero-energia-1200.webp" srcSet="/img/hero-energia-640.webp 640w, /img/hero-energia-1200.webp 1200w" sizes="100vw" alt="" />
      <div className="launch-shade" aria-hidden="true" />
      <div className="launch-timer" role="timer" aria-live="off" aria-label={`${r.d} dias, ${r.h} horas, ${r.m} minutos e ${r.s} segundos`}>
        {units.map(([v, l]) => (
          <div key={l} className="launch-unit">
            <span className="launch-num">{v}</span>
            <span className="launch-lbl">{l}</span>
          </div>
        ))}
      </div>
    </main>
  );
}
