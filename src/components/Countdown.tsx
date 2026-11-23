import { useEffect, useState } from "react";

/** 05.02.2027, 00h00 em Luanda (UTC+1). */
export const LAUNCH_AT = Date.UTC(2027, 1, 4, 23, 0, 0);

export function remaining(now: number, target = LAUNCH_AT) {
  const ms = Math.max(0, target - now);
  const s = Math.floor(ms / 1000);
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

const pad = (n: number) => String(n).padStart(2, "0");

export interface CountdownLabels { d: string; h: string; m: string; s: string; aria: (r: ReturnType<typeof remaining>) => string }

export const PT_LABELS: CountdownLabels = {
  d: "dias", h: "horas", m: "min", s: "seg",
  aria: (r) => `Faltam ${r.d} dias, ${r.h} horas, ${r.m} minutos e ${r.s} segundos`,
};

/** Contagem decrescente em cartões de vidro. */
export function Countdown({ labels = PT_LABELS, className = "", target = LAUNCH_AT }: { labels?: CountdownLabels; className?: string; target?: number }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const r = remaining(now, target);
  const units: [string, string][] = [[String(r.d), labels.d], [pad(r.h), labels.h], [pad(r.m), labels.m], [pad(r.s), labels.s]];
  return (
    <div className={`countdown ${className}`} role="timer" aria-live="off" aria-label={labels.aria(r)}>
      {units.map(([v, l]) => (
        <div key={l} className="cd-unit">
          <span className="cd-num">{v}</span>
          <span className="cd-lbl">{l}</span>
        </div>
      ))}
    </div>
  );
}
