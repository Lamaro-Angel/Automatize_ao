import { useEffect, useRef, useState, type FormEvent } from "react";
import { useI18n } from "../i18n";
import { ASSISTANT_AVATAR, whatsappLink } from "../config";
import { bestMatch } from "../lib/demoMatch";
import { OFFLINE_ANSWERS, OFFLINE_DEFAULT } from "../lib/assistantKnowledge";

interface Msg { role: "user" | "assistant"; content: string }

export function offlineReply(text: string): string {
  const i = bestMatch(text, OFFLINE_ANSWERS);
  return i >= 0 ? OFFLINE_ANSWERS[i].answer : OFFLINE_DEFAULT;
}

async function ask(messages: Msg[], lang: string): Promise<string> {
  const last = messages[messages.length - 1].content;
  try {
    const r = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages, lang }),
    });
    if (r.ok) {
      const d = (await r.json()) as { ok?: boolean; reply?: string };
      if (d.ok && d.reply) return d.reply;
    }
  } catch { /* sem rede ou sem servidor: usa as respostas de reserva */ }
  return offlineReply(last);
}

/** Abre o assistente e faz-lhe uma pergunta (usado, por exemplo, no "Saber mais" do Imagine). */
export function askAssistant(question: string) {
  window.dispatchEvent(new CustomEvent<string>("automatize:ask", { detail: question }));
}

/** Assistente do site: botão flutuante que abre uma conversa com a IA da Automatize. */
export function ChatWidget() {
  const { t, lang } = useI18n();
  const a = t.assistant;
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [tip, setTip] = useState(0);
  const [tipsOff, setTipsOff] = useState(() => {
    try { return sessionStorage.getItem("automatize.tips") === "off"; } catch { return false; }
  });
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Uma pergunta diferente a cada 5 segundos, enquanto a conversa está fechada.
  useEffect(() => {
    if (open || tipsOff) return;
    const id = window.setInterval(() => setTip((i) => (i + 1) % a.teasers.length), 5000);
    return () => window.clearInterval(id);
  }, [open, tipsOff, a.teasers.length]);

  const hideTips = () => {
    setTipsOff(true);
    try { sessionStorage.setItem("automatize.tips", "off"); } catch { /* sem armazenamento */ }
  };

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, busy]);

  const send = async (raw: string) => {
    const q = raw.trim();
    if (!q || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: q.slice(0, 800) }];
    setMsgs(next);
    setText("");
    setBusy(true);
    const reply = await ask(next, lang);
    setMsgs((m) => [...m, { role: "assistant", content: reply }]);
    setBusy(false);
  };

  const askTeaser = (q: string) => { setOpen(true); void send(q); };
  const sendRef = useRef(send);
  sendRef.current = send;
  useEffect(() => {
    const onAsk = (e: Event) => {
      const q = (e as CustomEvent<string>).detail;
      if (typeof q === "string" && q) { setOpen(true); void sendRef.current(q); }
    };
    window.addEventListener("automatize:ask", onAsk);
    return () => window.removeEventListener("automatize:ask", onAsk);
  }, []);

  const onSubmit = (e: FormEvent) => { e.preventDefault(); void send(text); };

  return (
    <div className={`aw ${open ? "is-open" : ""}`}>
      {open && (
        <section className="aw-panel" role="dialog" aria-label={a.name} aria-modal="false">
          <header className="aw-head">
            <span className="aw-avatar"><img src={ASSISTANT_AVATAR} alt="" width="40" height="40" /></span>
            <div className="aw-id">
              <strong>{a.name}</strong>
              <small><i aria-hidden="true" /> {a.status}</small>
            </div>
            <button type="button" className="aw-x" onClick={() => setOpen(false)} aria-label={a.close}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </header>
          <div className="aw-body" ref={listRef} aria-live="polite">
            <p className="aw-b out">{a.greeting}</p>
            {msgs.length === 0 && (
              <div className="aw-chips">
                {a.suggestions.map((s) => <button key={s} type="button" onClick={() => void send(s)}>{s}</button>)}
              </div>
            )}
            {msgs.map((m, i) => <p key={i} className={`aw-b ${m.role === "user" ? "in" : "out"}`}>{m.content}</p>)}
            {busy && <p className="aw-b out aw-typing" aria-label={a.typing}><span /><span /><span /></p>}
          </div>
          <form className="aw-form" onSubmit={onSubmit}>
            <input
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={a.placeholder}
              aria-label={a.placeholder}
              maxLength={800}
              autoComplete="off"
            />
            <button type="submit" disabled={!text.trim() || busy} aria-label={a.send}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 12l16-8-6 16-2.5-6.5L4 12z" fill="currentColor" /></svg>
            </button>
          </form>
          <footer className="aw-foot">
            <a href={whatsappLink(a.waMessage)} target="_blank" rel="noopener">{a.human}</a>
            <span>{a.disclaimer}</span>
          </footer>
        </section>
      )}
      {!open && !tipsOff && (
        <div className="aw-tip">
          <button type="button" key={tip} className="aw-tip-q" onClick={() => askTeaser(a.teasers[tip])}>{a.teasers[tip]}</button>
          <button type="button" className="aw-tip-x" onClick={hideTips} aria-label={a.dismiss}>
            <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
          </button>
        </div>
      )}
      <button type="button" className="aw-fab" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? a.close : a.open} title={a.cta}>
        <span className="aw-avatar"><img src={ASSISTANT_AVATAR} alt="" width="56" height="56" /></span>
        <span className="aw-dot" aria-hidden="true" />
      </button>
    </div>
  );
}
