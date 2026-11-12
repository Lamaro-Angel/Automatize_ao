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
import { useI18n } from "./i18n";
import { useEffect } from "react";

function Page() {
  const { lang } = useI18n();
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
      <a className="skip" href="#servicos">Saltar para o conteúdo</a>
      <Nav />
      <main>
        <Hero />
        <Strip />
        <How />
        <Services />
        <Sectors />
        <Gallery />
        <Schedule />
        <Audience />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}

export default function App({ lang }: { lang?: Lang }) {
  return (
    <I18nProvider initial={lang}>
      <Page />
    </I18nProvider>
  );
}
