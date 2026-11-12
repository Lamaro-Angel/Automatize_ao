import { useState } from "react";
import { useI18n } from "../i18n";

export function Faq() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section light" data-theme="light" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <div>
          <p className="eyebrow reveal">{t.faq.eyebrow}</p>
          <h2 id="faq-title" className="h2 reveal">{t.faq.title}</h2>
        </div>
        <div className="faq-list">
          {t.faq.items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q} className={`faq-item ${isOpen ? "open" : ""}`}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-b-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                    <span>{it.q}</span>
                    <i aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-${i}`} role="region" aria-labelledby={`faq-b-${i}`} className="faq-a">
                  <div><p>{it.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
