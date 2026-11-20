import { describe, expect, it } from "vitest";
import { bestMatch, matchesTrigger, normalize } from "../src/lib/demoMatch";
import { demoText } from "../src/i18n/demo";

describe("gatilhos da simulação", () => {
  it("ignora acentos, maiúsculas e pontuação", () => {
    expect(normalize("Olá! Quanto CUSTA a Pediatria?")).toBe("ola quanto custa a pediatria");
  });

  it("aceita palavra exata, início de palavra (*) e expressões", () => {
    expect(matchesTrigger("quero marcar", "marc*")).toBe(true);
    expect(matchesTrigger("marcacao para amanha", "marc*")).toBe(true);
    expect(matchesTrigger("desmarcar", "marc*")).toBe(false);
    expect(matchesTrigger("boa tarde a todos", "boa tarde")).toBe(true);
    expect(matchesTrigger("a tarde e boa", "boa tarde")).toBe(false);
    expect(matchesTrigger("consultas", "consulta")).toBe(false);
  });

  it("uma letra sozinha só conta em mensagens curtas", () => {
    expect(matchesTrigger("tamanho m", "m")).toBe(true);
    expect(matchesTrigger("vous pouvez m envoyer l adresse", "l")).toBe(false);
  });

  it("escolhe a resposta com mais gatilhos e, no empate, a primeira", () => {
    const c = [{ triggers: ["marc*"] }, { triggers: ["quanto", "cust*"] }, { triggers: ["ola"] }];
    expect(bestMatch("Olá, quanto custa?", c)).toBe(1);
    expect(bestMatch("Olá, quero marcar", c)).toBe(0);
    expect(bestMatch("nada a ver", c)).toBe(-1);
  });

  it("escrever o texto de cada sugestão leva a essa sugestão, em todas as línguas", () => {
    for (const [lang, d] of Object.entries(demoText)) {
      for (const flow of d.flows) {
        flow.steps.forEach((st, si) => {
          st.options.forEach((o, oi) => {
            const got = bestMatch(o.label, [...st.options, ...flow.intents, ...d.common]);
            expect(got, `${lang} ${flow.key} passo ${si + 1}: "${o.label}"`).toBe(oi);
          });
        });
      }
    }
  });
});
