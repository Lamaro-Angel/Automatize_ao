import { Link } from "../router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useI18n } from "../i18n";
import { whatsappLink } from "../config";
import { validateWaitlist, type WaitlistField } from "../lib/waitlist";
import { Icon } from "./icons";

type Status = "idle" | "sending" | "ok" | "error";

/** Secção "Quero um agente de WhatsApp": continua os Setores com pessoa, notificações e formulário. */
export function Lead() {
  const { t, lang } = useI18n();
  const w = t.lead;
  const stageRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  // o formulário fica escondido até alguém pedir um agente (botões que apontam para #reservar)
  const [open, setOpen] = useState(() => typeof window !== "undefined" && window.location.hash === "#reservar");
  const asked = useRef(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href="#reservar"]');
      if (!a) return;
      if (document.getElementById("reservar")) return; // já aberto: o deslize normal trata do resto
      e.preventDefault();
      asked.current = true;
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // depois de abrir, desliza até ao formulário (o mesmo deslize suave das outras âncoras) e põe o cursor no nome
  useEffect(() => {
    if (!open || !asked.current) return;
    asked.current = false;
    let t2: number | undefined;
    window.dispatchEvent(new Event("resize")); // o deslize suave volta a medir a página, já com o formulário
    // pequena espera: o deslize suave precisa de medir a página já com o formulário
    const t1 = window.setTimeout(() => {
      const el = document.getElementById("reservar");
      if (!el) return;
      // agora que o formulário existe, repetir o clique deixa o deslize normal (Lenis) tratar do resto
      document.querySelector<HTMLAnchorElement>('a[href="#reservar"]')?.click();
      t2 = window.setTimeout(() => el.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true }), 1100);
    }, 500);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
  }, [open]);

  // a pessoa entra primeiro e as notificações sobem quando a secção aparece no ecrã
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !("IntersectionObserver" in window)) { setShown(true); return; }
    const io = new IntersectionObserver((ents) => {
      if (ents.some((e) => e.isIntersecting)) { setShown(true); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const f = w.form;
  const [v, setV] = useState({ name: "", phone: "", email: "", business: "", consent: false, website: "" });
  const [errors, setErrors] = useState<Partial<Record<WaitlistField, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = <K extends keyof typeof v>(k: K, val: (typeof v)[K]) => setV((s) => ({ ...s, [k]: val }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    const r = validateWaitlist({ ...v, lang });
    if (!r.ok) {
      if (r.field !== "bot") setErrors({ [r.field]: true });
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, lang }),
      });
      setStatus(res.ok ? "ok" : "error");
    } catch {
      setStatus("error");
    }
  }

  const err = (k: WaitlistField) => (errors[k] ? f.errors[k] : null);

  return (
    <>
      <section id="agente" className="wl-hero" aria-labelledby="wl-title">
        <div className="wrap wl-copy">
          <h2 id="wl-title" className="wl-title">{w.title}</h2>
          <a className="btn btn-lg wl-cta" href="#reservar">{w.cta}</a>
        </div>

        <div ref={stageRef} className={`wl-stage${shown ? " in" : ""}`}>
          <div className="wl-circle" aria-hidden="true" />
          <div className="wl-person">
            <img src="/img/agente-mulher-meio-520.webp" srcSet="/img/agente-mulher-meio-400.webp 400w, /img/agente-mulher-meio-520.webp 520w" sizes="(max-width: 560px) 62vw, 330px" width={520} height={660} alt="" loading="lazy" decoding="async" />
          </div>
          {w.cards.map((c, i) => (
            <div key={c.key} className={`wl-card c${i + 1}`} style={{ ["--d" as string]: `${0.9 + i * 0.6}s` }} aria-hidden="true">
              <span className="wl-ic"><Icon name={c.key} size={20} /></span>
              <div>
                <strong>{c.title}</strong>
                <small>{c.text}</small>
              </div>
              <i className="wl-bar" />
            </div>
          ))}
        </div>
      </section>

      {open && (
      <section id="reservar" className="wl-form-sec" aria-labelledby="wl-form-title">
        <div className="wl-form-card">
          {status === "ok" ? (
            <div className="wl-ok" role="status">
              <Icon name="check" size={56} />
              <h3>{f.okTitle}</h3>
              <p>{f.okText}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <h3 id="wl-form-title">{f.title}</h3>
              <p className="wl-form-text">{f.text}</p>

              <label className="wl-field">
                <span>{f.name}</span>
                <input type="text" name="name" autoComplete="name" placeholder={f.namePh} value={v.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
                {err("name") && <em id="e-name" role="alert">{err("name")}</em>}
              </label>

              <div className="wl-field">
                <label htmlFor="wl-phone">{f.phone}</label>
                <div className="wl-phone">
                  <b aria-hidden="true">+244</b>
                  <input id="wl-phone" type="tel" name="phone" inputMode="tel" autoComplete="tel" placeholder={f.phonePh} value={v.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "e-phone" : undefined} />
                </div>
                {err("phone") && <em id="e-phone" role="alert">{err("phone")}</em>}
              </div>

              <label className="wl-field">
                <span>{f.email}</span>
                <input type="email" name="email" autoComplete="email" placeholder={f.emailPh} value={v.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
                {err("email") && <em id="e-email" role="alert">{err("email")}</em>}
              </label>

              <label className="wl-field">
                <span>{f.business}</span>
                <select name="business" value={v.business} onChange={(e) => set("business", e.target.value)} aria-invalid={!!errors.business} aria-describedby={errors.business ? "e-business" : undefined}>
                  <option value="">{f.businessPh}</option>
                  {f.businesses.map((b) => <option key={b.v} value={b.v}>{b.l}</option>)}
                </select>
                {err("business") && <em id="e-business" role="alert">{err("business")}</em>}
              </label>

              {/* campo-armadilha para robôs: escondido das pessoas */}
              <div className="wl-trap" aria-hidden="true">
                <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => set("website", e.target.value)} /></label>
              </div>

              <label className="wl-check">
                <input type="checkbox" checked={v.consent} onChange={(e) => set("consent", e.target.checked)} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "e-consent" : undefined} />
                <span>{f.consent}</span>
              </label>
              {err("consent") && <em id="e-consent" className="wl-err" role="alert">{err("consent")}</em>}

              <button type="submit" className="btn btn-lg wl-submit" disabled={status === "sending"}>
                {status === "sending" ? f.sending : f.submit}
              </button>

              {status === "error" && (
                <p className="wl-server" role="alert">
                  {f.errors.server}{" "}
                  <a href={whatsappLink(t.hero.waMessage)} target="_blank" rel="noopener">{f.whatsapp}</a>
                </p>
              )}
              <p className="wl-privacy">{f.privacy} <Link to="/privacidade">{t.legal.formLink}</Link></p>
            </form>
          )}
        </div>
      </section>
      )}
    </>
  );
}
