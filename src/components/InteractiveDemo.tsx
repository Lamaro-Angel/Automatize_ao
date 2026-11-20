import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useI18n } from "../i18n";
import { demoText, type DemoOption } from "../i18n/demo";
import { bestMatch } from "../lib/demoMatch";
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
 * O visitante escolhe o negócio e escreve livremente (ou toca numa sugestão).
 * Cada mensagem é comparada com os gatilhos das respostas guardadas (src/i18n/demo.ts).
 */
export function InteractiveDemo({ intro }: { intro?: ReactNode }) {
  const { t, lang } = useI18n();
  const d = demoText[lang];
  const [sector, setSector] = useState(0);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const body = useRef<HTMLDivElement>(null);
  const reduce = typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const delay = reduce ? 0 : TYPING_MS;

  const flow = d.flows[sector];
  const started = msgs.length > 1;
  const done = !typing && step >= flow.steps.length && started;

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
    setDraft("");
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
    if (el?.scrollTo) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [msgs, typing, reduce]);

  const options: DemoOption[] = step < flow.steps.length ? flow.steps[step].options : [];

  /** Toque numa sugestão: segue esse caminho da conversa. */
  const pick = (o: DemoOption) => {
    setMsgs((m) => [...m, { from: "me", text: o.label }]);
    botSays(o.reply, () => setStep((s) => s + 1));
  };

  /** Mensagem escrita: procura o gatilho e dá a resposta guardada. */
  const answer = (text: string) => {
    setMsgs((m) => [...m, { from: "me", text }]);
    const candidates = [...options, ...flow.intents, ...d.common];
    const i = bestMatch(text, candidates);
    if (i >= 0 && i < options.length) {
      botSays(options[i].reply, () => setStep((s) => s + 1));
    } else if (i >= 0) {
      botSays(candidates[i].reply.replace("{business}", flow.business));
    } else {
      botSays(d.fallback);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || typing || !started) return;
    setDraft("");
    answer(text);
  };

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
          <button type="button" className="idemo-reset" aria-label={d.restart} title={d.restart} onClick={() => start(sector)}><Icon name="refresh" size={18} /></button>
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
          {done ? (
            <div className="idemo-done">
              <p>{d.done}</p>
              <a className="btn btn-accent" href={whatsappLink(d.waMessage)} target="_blank" rel="noopener">{d.cta}</a>
            </div>
          ) : (
            <>
              <p className="idemo-hint">{d.hint}</p>
              <div className="idemo-chips">
                {options.map((o) => (
                  <button key={o.label} type="button" className="idemo-reply" disabled={typing || !started} onClick={() => pick(o)}>{o.label}</button>
                ))}
              </div>
            </>
          )}
          <form className="idemo-input" onSubmit={onSubmit}>
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={d.placeholder}
              aria-label={d.placeholder}
              maxLength={200}
              autoComplete="off"
              enterKeyHint="send"
            />
            <button type="submit" aria-label={d.send} disabled={!draft.trim() || typing || !started}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4l17.45-7.48a1 1 0 000-1.84L3.4 3.6a.99.99 0 00-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z" /></svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
