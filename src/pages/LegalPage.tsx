import { useEffect } from "react";
import { useI18n } from "../i18n";
import { Link } from "../router";
import { COMPANY, whatsappLink } from "../config";
import { legalDocs } from "../legal/content";

/** Política de Privacidade e Termos de Uso. O texto é sempre o português (versão que vale). */
export function LegalPage({ slug }: { slug: "privacidade" | "termos" }) {
  const { t, lang } = useI18n();
  const doc = legalDocs[slug];
  const other = legalDocs[slug === "privacidade" ? "termos" : "privacidade"];

  useEffect(() => {
    document.title = `${doc.title} | Automatize`;
    return () => { document.title = t.meta.title; };
  }, [doc.title, t.meta.title]);

  return (
    <>
      <header className="page-hero legal-hero" data-theme="dark">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">{t.pages.ui.detail.breadcrumbHome}</Link><span>/</span><span aria-current="page">{doc.title}</span></nav>
          <h1 className="display page-title" lang="pt">{doc.title}</h1>
          <p className="lead legal-updated" lang="pt">{doc.updated}</p>
        </div>
      </header>
      <section className="section light legal" data-theme="light">
        <div className="wrap legal-wrap" lang="pt">
          {lang !== "pt" && <p className="legal-note" lang={lang}>{t.legal.onlyPt}</p>}
          <p className="legal-intro">{doc.intro}</p>
          <nav className="legal-toc" aria-label={doc.title}>
            <ol>{doc.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.h.replace(/^\d+\.\s*/, "")}</a></li>)}</ol>
          </nav>
          {doc.sections.map((s) => (
            <section key={s.id} id={s.id} className="legal-sec" aria-labelledby={`h-${s.id}`}>
              <h2 id={`h-${s.id}`}>{s.h}</h2>
              {s.table && (
                <div className="legal-table-wrap">
                  <table className="legal-table">
                    <thead><tr><th scope="col">{s.table.head[0]}</th><th scope="col">{s.table.head[1]}</th></tr></thead>
                    <tbody>{s.table.rows.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td></tr>)}</tbody>
                  </table>
                </div>
              )}
              {s.p?.map((x) => <p key={x}>{x}</p>)}
              {s.list && <ul>{s.list.map((x) => <li key={x}>{x}</li>)}</ul>}
            </section>
          ))}
          <aside className="legal-contact" aria-labelledby="legal-contact-h">
            <h2 id="legal-contact-h" lang={lang}>{t.legal.contactTitle}</h2>
            <p>
              <strong>{COMPANY.name}</strong><br />
              {COMPANY.nif && <>{t.legal.nif}: {COMPANY.nif}<br /></>}
              {COMPANY.address}
              {COMPANY.email && <><br />{t.legal.email}: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></>}
            </p>
            <a className="btn btn-primary" href={whatsappLink(t.legal.waMessage)} target="_blank" rel="noopener" lang={lang}>{t.legal.whatsapp}</a>
            <p className="legal-other" lang={lang}>{t.legal.other}: <Link to={`/${other.slug}`}>{other.title}</Link></p>
          </aside>
        </div>
      </section>
    </>
  );
}
