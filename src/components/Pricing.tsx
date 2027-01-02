import { siInstagram, siMessenger, siWhatsapp } from "simple-icons";
import { useI18n } from "../i18n";
import { pricing, type Cell, type Channel } from "../i18n/pricing";
import { whatsappLink } from "../config";
import { usdOf, withUsd } from "../lib/money";
import { Icon } from "./icons";

interface Plan { name: string; price: string; unit?: string; features: string[]; highlight?: boolean }

const GLOBE = "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c-2.6 2.6-3.8 5.6-3.8 9s1.2 6.4 3.8 9M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9";
const PATHS: Record<Channel, string> = { whatsapp: siWhatsapp.path, instagram: siInstagram.path, messenger: siMessenger.path, site: GLOBE };

function ChannelIcon({ ch, size = 18 }: { ch: Channel; size?: number }) {
  return ch === "site"
    ? <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true"><path d={PATHS.site} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></svg>
    : <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true"><path d={PATHS[ch]} fill="currentColor" /></svg>;
}

/** Cartões dos planos, com os canais de cada um bem visíveis. */
export function PlanCards({ plans, waMessage, quote }: { plans: Plan[]; waMessage: string; quote: string }) {
  const { lang } = useI18n();
  const p = pricing[lang];
  return (
    <div className="plans">
      {plans.map((pl, i) => (
        <article key={pl.name} className={`plan reveal ${pl.highlight ? "highlight" : ""}`}>
          {pl.highlight && <span className="plan-pop">{p.popular}</span>}
          <h3>{pl.name}</h3>
          <p className="plan-price"><b>{pl.price}</b> {pl.unit && <small>{withUsd(pl.unit, lang)}</small>}</p>
          {usdOf(pl.price, lang) && <p className="plan-usd">{usdOf(pl.price, lang)} {pl.unit?.split(" · ")[0]}</p>}
          <div className="plan-channels" aria-label={p.channelsLabel}>
            <span className="plan-ch-label">{p.channelsLabel}</span>
            <ul>
              {(Object.keys(p.channelNames) as Channel[]).map((ch) => {
                const st = p.planChannels[i]?.[ch] ?? "off";
                const label = `${p.channelNames[ch]}: ${st === "on" ? p.included : st === "soon" ? p.soon : p.notIncluded}`;
                return (
                  <li key={ch} className={`ch ch-${st}`} title={label}>
                    <ChannelIcon ch={ch} />
                    <span className="sr-only">{label}</span>
                    {st === "soon" && <i aria-hidden="true">{p.soon}</i>}
                  </li>
                );
              })}
            </ul>
          </div>
          <ul>{pl.features.map((f) => <li key={f}><Icon name="check" size={18} />{f}</li>)}</ul>
          <a className={`btn ${pl.highlight ? "btn-accent" : "btn-primary"}`} href={whatsappLink(waMessage)} target="_blank" rel="noopener">{quote}</a>
        </article>
      ))}
    </div>
  );
}

function CellView({ v, lang, soon, yes, no }: { v: Cell; lang: string; soon: string; yes: string; no: string }) {
  if (v === true) return <span className="pt-yes" title={yes}><Icon name="check" size={18} /><span className="sr-only">{yes}</span></span>;
  if (v === false) return <span className="pt-no" title={no} aria-label={no}>—</span>;
  if (v === "soon") return <span className="pt-soon">{soon}</span>;
  return <span>{withUsd(v, lang)}</span>;
}

/** Tabela de comparação por categorias. */
export function PlanTable({ plans }: { plans: Plan[] }) {
  const { lang } = useI18n();
  const p = pricing[lang];
  const hi = plans.findIndex((pl) => pl.highlight);
  return (
    <section className="plan-compare reveal" aria-labelledby="compare-title">
      <h3 id="compare-title" className="h3">{p.compareTitle}</h3>
      <p className="plan-compare-text">{p.compareText}</p>
      <div className="pt-wrap">
        <table className="pt">
          <thead>
            <tr>
              <th scope="col" className="pt-feat">{p.feature}</th>
              {plans.map((pl, i) => (
                <th key={pl.name} scope="col" className={i === hi ? "pt-hi" : ""}>
                  <span className="pt-name">{pl.name}</span>
                  <span className="pt-price">{pl.price}</span>
                  {usdOf(pl.price, lang) && <span className="pt-usd">{usdOf(pl.price, lang)}</span>}
                </th>
              ))}
            </tr>
          </thead>
          {p.groups.map((g) => (
            <tbody key={g.name}>
              <tr className="pt-group"><th scope="rowgroup" colSpan={plans.length + 1}>{g.name}</th></tr>
              {g.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="pt-feat">{r.label}</th>
                  {r.values.slice(0, plans.length).map((v, i) => (
                    <td key={i} className={i === hi ? "pt-hi" : ""}><CellView v={v} lang={lang} soon={p.soon} yes={p.included} no={p.notIncluded} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className="pt-note">{p.note}</p>
    </section>
  );
}
