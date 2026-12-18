import { isVisiblePath, FULL_SITE } from "./siteMode";
import { useEffect } from "react";
import { I18nProvider, type Lang, useI18n } from "./i18n";
import { RouterProvider, useRouter } from "./router";
import { useReveal } from "./hooks/useReveal";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Sectors } from "./components/Sectors";
import { Lead } from "./components/Lead";
import { Faq } from "./components/Faq";
import { Cta, Footer } from "./components/CtaFooter";
import { ServicesPage } from "./pages/ServicesPage";
import { ServicePage } from "./pages/ServicePage";
import { HowPage } from "./pages/HowPage";
import { LegalPage } from "./pages/LegalPage";
import { LaunchPage } from "./pages/LaunchPage";
import { ImaginePage } from "./pages/ImaginePage";
import { ChatWidget } from "./components/ChatWidget";

function Home() {
  return (
    <>
      <Hero />
      {FULL_SITE && <Services />}
      <Sectors />
      <Lead />
      <Faq />
      <Cta />
    </>
  );
}

function Routes() {
  const { path, navigate } = useRouter();
  const visible = isVisiblePath(path);
  useEffect(() => { if (!visible) navigate("/", true); }, [visible, navigate]);
  if (path === "/" || !visible) return <Home />;
  if (path === "/produtos" || path === "/servicos") return <ServicesPage />;
  if (path === "/como-funciona") return <HowPage />;
  if (path === "/imagine") return <ImaginePage />;
  if (path === "/privacidade") return <LegalPage slug="privacidade" />;
  if (path === "/termos") return <LegalPage slug="termos" />;
  const m = path.match(/^\/(?:produtos|servicos)\/([a-z0-9-]+)$/);
  if (m) return <ServicePage slug={m[1]} />;
  return <ServicePage slug="" />;
}

function Page() {
  const { lang } = useI18n();
  const { path } = useRouter();
  useReveal(`${path}|${lang}`);
  if (path === "/lancamento" && FULL_SITE) return <LaunchPage />;
  return (
    <>
      <a className="skip" href="#conteudo">Saltar para o conteúdo</a>
      <Nav />
      <main id="conteudo">
        <Routes />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}

export default function App({ lang, path }: { lang?: Lang; path?: string }) {
  return (
    <RouterProvider initial={path}>
      <I18nProvider initial={lang}>
        <Page />
      </I18nProvider>
    </RouterProvider>
  );
}
