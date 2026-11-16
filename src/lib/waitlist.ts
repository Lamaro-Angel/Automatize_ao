/** Validação da lista de espera, partilhada entre o formulário e a função do servidor. */
export const BUSINESS_TYPES = ["saude", "beleza", "restauracao", "ensino", "oficinas", "comercio", "outro"] as const;
export type BusinessType = (typeof BUSINESS_TYPES)[number];

export interface WaitlistInput {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  business?: unknown;
  consent?: unknown;
  lang?: unknown;
  website?: unknown; // campo-armadilha para robôs: tem de vir vazio
}

export interface WaitlistData {
  name: string;
  phone: string; // só dígitos, com indicativo (ex.: 244923000000)
  email: string | null;
  business: BusinessType;
  lang: string;
}

export type WaitlistField = "name" | "phone" | "email" | "business" | "consent";
export type WaitlistResult = { ok: true; data: WaitlistData } | { ok: false; field: WaitlistField | "bot" };

/** Normaliza um número de telemóvel. Aceita 9 dígitos angolanos (9XX XXX XXX), com ou sem 244, ou outro número internacional. */
export function normalizePhone(raw: string): string | null {
  const d = raw.replace(/\D/g, "").replace(/^00/, "");
  if (/^9\d{8}$/.test(d)) return `244${d}`;
  if (/^244\d{9}$/.test(d)) return d;
  if (/^\d{10,15}$/.test(d)) return d;
  return null;
}

export function validateWaitlist(input: WaitlistInput): WaitlistResult {
  if (typeof input.website === "string" && input.website.trim() !== "") return { ok: false, field: "bot" };
  const name = typeof input.name === "string" ? input.name.trim().replace(/\s+/g, " ") : "";
  if (name.length < 2 || name.length > 100) return { ok: false, field: "name" };
  const phone = typeof input.phone === "string" ? normalizePhone(input.phone) : null;
  if (!phone) return { ok: false, field: "phone" };
  const emailRaw = typeof input.email === "string" ? input.email.trim() : "";
  if (emailRaw && (emailRaw.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailRaw))) return { ok: false, field: "email" };
  const business = (BUSINESS_TYPES as readonly string[]).includes(input.business as string) ? (input.business as BusinessType) : null;
  if (!business) return { ok: false, field: "business" };
  if (input.consent !== true) return { ok: false, field: "consent" };
  const lang = ["pt", "en", "fr"].includes(input.lang as string) ? (input.lang as string) : "pt";
  return { ok: true, data: { name, phone, email: emailRaw || null, business, lang } };
}
