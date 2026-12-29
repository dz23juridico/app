import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseCsv, PORTOES } from "./gerar-matrizes-pc.mjs";

const VERIFIED = new Set(["PASS", "CI_VERIFIED"]);
const EXCLUDED = new Set(["POS_PILOTO"]);

function commonSha(rows) {
  const shas = [...new Set(rows.map(row => row.sha).filter(Boolean))];
  return { sha: shas.length === 1 ? shas[0] : shas.length ? "MIXED" : null, shas };
}

function summarize(rows, { official = false } = {}) {
  const candidates = rows.filter(row => {
    if (EXCLUDED.has(row.portao)) return false;
    return official ? row.prioridade === "MUST" && row.id !== "RQ-53" : true;
  });
  const verified = candidates.filter(row => VERIFIED.has(row.estado));
  for (const row of verified) {
    if (!row.sha || !row.evidencia || !row.data || !row.nivel_ci) {
      throw new Error(`Linha verificável sem SHA, evidência, data ou nível CI: ${row.id}@${row.portao}`);
    }
  }
  const { sha, shas } = commonSha(verified);
  const dates = [...new Set(verified.map(row => row.data).filter(Boolean))];
  return {
    numerador: verified.length,
    denominador: candidates.length,
    percentual: candidates.length ? Number((verified.length * 100 / candidates.length).toFixed(2)) : null,
    sha,
    shas,
    data: dates.length === 1 ? dates[0] : dates.length ? "MIXED" : null,
  };
}

function byGate(rows) {
  return Object.fromEntries(PORTOES.filter(gate => gate !== "POS_PILOTO").map(gate => [
    gate,
    summarize(rows.filter(row => row.portao === gate), { official: true }),
  ]));
}

export function calculateProgress(productRows, frontendRows) {
  const product = summarize(productRows, { official: true });
  const frontend = summarize(frontendRows);
  return {
    generatedAt: new Date().toISOString(),
    rule: "Somente MUST em PASS ou CI_VERIFIED conta para o percentual oficial; RQ-53 condicional e POS_PILOTO ficam fora.",
    produto: { ...product, porPortao: byGate(productRows) },
    telas: frontend,
    telasRegra: "As telas são informadas separadamente e não formam o percentual oficial do produto.",
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(fileURLToPath(new URL("../..", import.meta.url)));
  const product = parseCsv(readFileSync(resolve(root, "docs/MATRIZ_ACEITE.csv"), "utf8"));
  const frontend = parseCsv(readFileSync(resolve(root, "docs/frontend/ACEITE.csv"), "utf8"));
  console.log(JSON.stringify(calculateProgress(product, frontend), null, 2));
}
