import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useI18n } from "../i18n";
import { demoText } from "../i18n/demo";
import { whatsappLink } from "../config";
import { Icon } from "./icons";

type Msg = { from: "me" | "bot"; text: string };

function Ticks() {
  return (
    <svg viewBox="0 0 18 11" width="16" height="10" aria-hidden="true" fill="none" stroke="#2fa8e6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 6l3 3 6-7.5" /><path d="M7 7.5l1.5 1.5 6-7.5" />
    </svg>
  );
}

const TYPING_MS = 1100;

/**
 * Simulação interativa de uma conversa no WhatsApp.
 * O visitante escolhe o tipo de negócio e faz de cliente, tocando nas respostas sugeridas.
 */
export function InteractiveDemo({ intro }: { intro?: ReactNode }) {
  const { t, lang } = useI18n();
  const d = demoText[lang];
  const [sector, setSector] = useState(0);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const body = useRef<HTMLDivElement>(null);
  const reduce = typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const delay = reduce ? 0 : TYPING_MS;

  const flow = d.flows[sector];
  const done = !typing && step >= flow.steps.length && msgs.length > 1;

  const botSays = useCallback((text: string, after: () => void = () => {}) => {
    clearTimeout(timer.current);
    setTyping(true);
    timer.current = setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", text }]);
      after();
    }, delay);
  }, [delay]);

  const start = useCallback((i: number) => {
    setSector(i);
    setStep(0);
    setMsgs([{ from: "me", text: d.hello }]);
    botSays(d.flows[i].greeting);
  }, [d, botSays]);

  // Arranca (e recomeça quando muda o idioma).
  useEffect(() => {
    start(sector);
    return () => clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  // Mantém a última mensagem à vista, sem mexer no scroll da página.
  useEffect(() => {
    const el = body.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [msgs, typing, reduce]);

  const pick = (label: string, reply: string) => {
    setMsgs((m) => [...m, { from: "me", text: label }]);
    botSays(reply, () => setStep((s) => s + 1));
  };

  const options = !typing && step < flow.steps.length && msgs.length > 1 ? flow.steps[step].options : [];
  const time = (i: number) => `10:${String(40 + Math.floor(i / 2)).padStart(2, "0")}`;

  return (
    <div className="idemo">
      <div className="idemo-pick">
        {intro && <div className="idemo-intro">{intro}</div>}
        <p className="idemo-label">{d.choose}</p>
        <div className="idemo-sectors" role="group" aria-label={d.choose}>
          {t.sectors.items.map((x, i) => (
            <button key={x.key} type="button" aria-pressed={i === sector} className={i === sector ? "on" : ""} onClick={() => start(i)}>
              <Icon name={x.key} size={18} /> {x.tab}
            </button>
          ))}
        </div>
      </div>

      <div className="psim idemo-phone">
        <div className="psim-head">
          <span className="psim-avatar" aria-hidden="true"><Icon name={flow.key} size={20} /></span>
          <div><strong>{flow.business}</strong><small>{typing ? d.typing : d.status}</small></div>
        </div>
        <div className="psim-body idemo-body" ref={body} aria-live="polite">
          <span className="wa-day" aria-hidden="true">{t.pages.ui.chatToday}</span>
          {msgs.map((m, i) => (
            <p key={`${sector}-${i}`} className={`wa-b psim-msg ${m.from === "me" ? "out" : "in"}`}>
              {m.text}
              <time aria-hidden="true">{time(i)}{m.from === "me" && <> <Ticks /></>}</time>
            </p>
          ))}
          {typing && <p className="wa-b in psim-typing idemo-typing" aria-label={d.typing}><i /><i /><i /></p>}
        </div>
        <div className="idemo-replies">
          {options.length > 0 && (
            <>
              <p className="idemo-hint">{d.hint}</p>
              {options.map((o) => (
                <button key={o.label} type="button" className="idemo-reply" onClick={() => pick(o.label, o.reply)}>{o.label}</button>
              ))}
            </>
          )}
          {done && (
            <div className="idemo-done">
              <p>{d.done}</p>
              <div className="idemo-done-actions">
                <a className="btn btn-accent" href={whatsappLink(d.waMessage)} target="_blank" rel="noopener">{d.cta}</a>
                <button type="button" className="idemo-restart" onClick={() => start(sector)}><Icon name="refresh" size={16} /> {d.restart}</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
