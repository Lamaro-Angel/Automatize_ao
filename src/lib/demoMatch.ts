/**
 * Motor de gatilhos da simulação: o visitante escreve livremente e procuramos
 * a resposta guardada cujos gatilhos aparecem na mensagem.
 *
 * Gatilhos:
 *  - "consulta"   → a palavra exata (sem acentos, maiúsculas indiferentes)
 *  - "marc*"      → qualquer palavra que comece por "marc" (marcar, marcação…)
 *  - "bom dia"    → a expressão completa, com várias palavras
 */

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function matchesTrigger(normText: string, trigger: string): boolean {
  const t = normalize(trigger.replace(/\*$/, ""));
  if (!t) return false;
  const words = normText.split(" ");
  if (trigger.endsWith("*")) return words.some((w) => w.startsWith(t));
  if (t.includes(" ")) return ` ${normText} `.includes(` ${t} `);
  // Uma letra ou um algarismo sozinho ("M", "2") só conta em mensagens curtas,
  // para "l'adresse" não ser lido como "tamanho L".
  if (t.length === 1 && words.length > 3) return false;
  return words.includes(t);
}

export function score(normText: string, triggers: string[]): number {
  return triggers.reduce((n, tr) => n + (matchesTrigger(normText, tr) ? 1 : 0), 0);
}

/**
 * Escolhe o candidato com mais gatilhos encontrados. Em caso de empate ganha o
 * que vem primeiro na lista (por isso a ordem dá prioridade). Devolve -1 se nenhum servir.
 */
export function bestMatch(text: string, candidates: { triggers: string[] }[]): number {
  const norm = normalize(text);
  let best = -1;
  let bestScore = 0;
  candidates.forEach((c, i) => {
    const s = score(norm, c.triggers);
    if (s > bestScore) { best = i; bestScore = s; }
  });
  return best;
}
