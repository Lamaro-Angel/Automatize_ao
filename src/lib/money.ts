import { USD_RATE } from "../config";

const KZ = /(\d{1,3}(?:[.,\s  ]\d{3})+|\d+)\s*Kz/g;

export function kzToUsd(kz: number, rate = USD_RATE): number {
  return Math.round(kz / rate);
}

function toNumber(raw: string): number {
  return Number(raw.replace(/[^\d]/g, ""));
}

function fmt(n: number, lang: string): string {
  return n.toLocaleString(lang === "en" ? "en-US" : lang === "fr" ? "fr-FR" : "pt-PT");
}

/** "35.000 Kz" → "≈ 38 USD" (primeiro valor em kwanzas do texto). */
export function usdOf(text: string, lang = "pt", rate = USD_RATE): string {
  const m = new RegExp(KZ.source).exec(text);
  return m ? `≈ ${fmt(kzToUsd(toNumber(m[1]), rate), lang)} USD` : "";
}

/** Acrescenta "(≈ X USD)" a cada valor em kwanzas: "instalação 25.000 Kz" → "instalação 25.000 Kz (≈ 27 USD)". */
export function withUsd(text: string, lang = "pt", rate = USD_RATE): string {
  return text.replace(KZ, (all, n: string) => `${all} (≈ ${fmt(kzToUsd(toNumber(n), rate), lang)} USD)`);
}
