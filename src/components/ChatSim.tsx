import { useEffect, useState } from "react";
import { useI18n } from "../i18n";
import type { ChatLine } from "../i18n/pages.types";

function Ticks() {
  return (
    <svg viewBox="0 0 18 11" width="16" height="10" aria-hidden="true" fill="none" stroke="#2fa8e6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 6l3 3 6-7.5" /><path d="M7 7.5l1.5 1.5 6-7.5" />
    </svg>
  );
}

const STEP_MS = 1500;
const HOLD_MS = 4500;

/** Simulação de uma conversa de WhatsApp: as mensagens aparecem uma a uma e repete. */
export function ChatSim({ title, status, messages, className = "" }: { title: string; status: string; messages: ChatLine[]; className?: string }) {
  const { t } = useI18n();
  const [shown, setShown] = useState(0);
  const total = messages.length;
  const reduce = typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduce) { setShown(total); return; }
    setShown(0);
    let n = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (n < total) { n += 1; setShown(n); timer = setTimeout(tick, STEP_MS); }
      else { timer = setTimeout(() => { n = 0; setShown(0); timer = setTimeout(tick, 700); }, HOLD_MS); }
    };
    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
  }, [total, reduce, messages]);

  const typingOut = shown < total && messages[shown]?.from === "out";
  const time = (i: number) => `10:${String(40 + Math.floor(i / 2)).padStart(2, "0")}`;

  return (
    <div className={`psim ${className}`} role="img" aria-label={`${title}: ${messages.map((m) => m.text).join(" ")}`}>
      <div className="psim-head" aria-hidden="true">
        <span className="psim-avatar"><img src="/brand/automatize-simbolo-lima.svg" alt="" width="26" height="19" /></span>
        <div><strong>{title}</strong><small>{typingOut ? t.pages.ui.typing : status}</small></div>
      </div>
      <div className="psim-body" aria-hidden="true">
        <span className="wa-day">{t.pages.ui.chatToday}</span>
        {messages.slice(0, shown).map((m, i) => (
          <p key={i} className={`wa-b psim-msg ${m.from}`}>
            {m.text}
            <time>{time(i)}{m.from === "out" && <> <Ticks /></>}</time>
          </p>
        ))}
        {typingOut && <p className="wa-b out psim-typing"><i /><i /><i /></p>}
      </div>
    </div>
  );
}
