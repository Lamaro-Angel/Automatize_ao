import { I18nProvider, type Lang } from "./i18n";
import { useReveal } from "./hooks/useReveal";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Strip } from "./components/Strip";
import { How } from "./components/How";
import { Services } from "./components/Services";
import { Sectors } from "./components/Sectors";
import { Lead } from "./components/Lead";
import { Gallery } from "./components/Gallery";
import { Schedule } from "./components/Schedule";
import { Audience } from "./components/Audience";
import { Faq } from "./components/Faq";
import { Cta, Footer } from "./components/CtaFooter";
import { useI18n } from "./i18n";
import { useEffect } from "react";
import { FULL_SITE } from "./config";
import { SiteModeContext, useFullSite } from "./siteMode";

function Page() {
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
        <Lead />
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

export default function App({ lang, full = FULL_SITE }: { lang?: Lang; full?: boolean }) {
  return (
    <SiteModeContext.Provider value={full}>
      <I18nProvider initial={lang}>
        <Page />
      </I18nProvider>
    </SiteModeContext.Provider>
  );
}
