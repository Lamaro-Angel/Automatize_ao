import { describe, expect, it } from "vitest";
import { dictionaries, detectLang, LANGS } from "../src/i18n";

function shape(o: unknown): unknown {
  if (Array.isArray(o)) return o.map(shape);
  if (o && typeof o === "object") return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, shape(v)]));
  return typeof o;
}

describe("traduções", () => {
  it("têm 3 idiomas: pt, en, fr", () => {
    expect(LANGS).toEqual(["pt", "en", "fr"]);
  });

  it("en e fr têm exatamente a mesma estrutura que pt", () => {
    for (const l of ["en", "fr"] as const) {
      expect(shape(dictionaries[l])).toEqual(shape(dictionaries.pt));
    }
  });

  it("nenhum texto está vazio", () => {
    const walk = (o: unknown, path: string) => {
      if (typeof o === "string") expect(o.trim().length, path).toBeGreaterThan(0);
      else if (Array.isArray(o)) o.forEach((v, i) => walk(v, `${path}[${i}]`));
      else if (o && typeof o === "object") Object.entries(o).forEach(([k, v]) => walk(v, `${path}.${k}`));
    };
    for (const l of LANGS) walk(dictionaries[l], l);
  });
});

describe("detectLang", () => {
  it("usa o idioma guardado quando é válido", () => {
    expect(detectLang("fr", "en-US")).toBe("fr");
  });
  it("usa sempre o português (de Angola) quando não há nada guardado, seja qual for o navegador", () => {
    expect(detectLang(null, "en-GB")).toBe("pt");
    expect(detectLang(null, "fr-FR")).toBe("pt");
  });
  it("volta ao português para idiomas não suportados ou valores inválidos", () => {
    expect(detectLang("xx", "de-DE")).toBe("pt");
    expect(detectLang(null, null)).toBe("pt");
  });
});
