import { I18nProvider, type Lang } from "./i18n";
import { useReveal } from "./hooks/useReveal";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Strip } from "./components/Strip";
import { How } from "./components/How";
import { Services } from "./components/Services";
import { Sectors } from "./components/Sectors";
import { Gallery } from "./components/Gallery";
import { Schedule } from "./components/Schedule";
import { Audience } from "./components/Audience";
import { Faq } from "./components/Faq";
import { Cta, Footer } from "./components/CtaFooter";
import { Waitlist } from "./components/Waitlist";
import { useI18n } from "./i18n";
import { useEffect } from "react";
import { FULL_SITE } from "./config";
import { SiteModeContext, useFullSite } from "./siteMode";

export type PageName = "home" | "waitlist";
export const WAITLIST_PATH = "/lista-de-espera";

function currentPage(): PageName {
  if (typeof window === "undefined") return "home";
  return window.location.pathname.replace(/\/+$/, "") === WAITLIST_PATH ? "waitlist" : "home";
}

function Page({ page }: { page: PageName }) {
  const { lang } = useI18n();
  const full = useFullSite();
  useReveal();
  // re-observar os .reveal quando o idioma muda (novos nós)
  useEffect(() => {
    document.querySelectorAll(".reveal:not(.in)").forEach((e) => {
      const r = e.getBoundingClientRect();
      if (r.top < window.innerHeight) e.classList.add("in");
    });
  }, [lang]);
  if (page === "waitlist") {
    return (
      <>
        <a className="skip" href="#reservar">Saltar para o conteúdo</a>
        <Nav page="waitlist" />
        <main>
          <Waitlist />
        </main>
        <Footer page="waitlist" />
      </>
    );
  }
  return (
    <>
      <a className="skip" href={full ? "#servicos" : "#setores"}>Saltar para o conteúdo</a>
      <Nav />
      <main>
        <Hero />
        {full && <Strip />}
        {full && <How />}
        {full && <Services />}
        <Sectors />
        {full && (
          <>
            <Gallery />
            <Schedule />
            <Audience />
            <Faq />
            <Cta />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}

export default function App({ lang, full = FULL_SITE, page }: { lang?: Lang; full?: boolean; page?: PageName }) {
  return (
    <SiteModeContext.Provider value={full}>
      <I18nProvider initial={lang}>
        <Page page={page ?? currentPage()} />
      </I18nProvider>
    </SiteModeContext.Provider>
  );
}
