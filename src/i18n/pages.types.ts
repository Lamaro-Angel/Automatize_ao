export interface ChatLine { from: "in" | "out"; text: string }

export interface Plan { name: string; price: string; unit: string; features: string[]; highlight?: boolean }

export interface ServicePage {
  slug: string;
  status: "available" | "production";
  name: string;
  tagline: string;
  intro: string;
  names?: string;
  benefits: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  chat?: { title: string; status: string; messages: ChatLine[] };
  /** Só o agente de WhatsApp tem preço publicado; os outros são orçamentados à medida. */
  priceFrom?: string;
  priceUnit?: string;
  plans?: Plan[];
  faq: { q: string; a: string }[];
  waMessage: string;
}

export interface Pages {
  ui: {
    available: string;
    production: string;
    from: string;
    details: string;
    custom: string;
    flagship: string;
    priceNote: string;
    services: {
      eyebrow: string; title: string; text: string;
      pricingEyebrow: string; pricingTitle: string; pricingText: string; othersNote: string;
    };
    detail: {
      breadcrumbHome: string; breadcrumbServices: string;
      cta: string; seePrices: string;
      productionTitle: string; productionText: string;
      benefits: string; steps: string; plans: string; plansText: string; faq: string;
      quote: string; others: string; notFoundTitle: string; notFoundText: string; back: string;
      quoteTitle: string; quoteText: string;
    };
    how: {
      eyebrow: string; title: string; text: string;
      stepsEyebrow: string; stepsTitle: string;
      detailEyebrow: string; detailTitle: string; details: { title: string; text: string }[];
      demoEyebrow: string; demoTitle: string; demoText: string;
      ctaTitle: string; ctaText: string; ctaButton: string; servicesButton: string;
    };
    chatToday: string;
    typing: string;
    social: string;
    soon: string;
  };
  services: ServicePage[];
}
