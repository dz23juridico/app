import test from "node:test";
import assert from "node:assert/strict";
import { calculateProgress } from "./calcular-progresso-pc.mjs";

const base = (overrides = {}) => ({
  id: "RQ-1", prioridade: "MUST", portao: "G-BASE", estado: "NAO_VERIFICADO",
  nivel_ci: "", sha: "", evidencia: "", data: "", ...overrides,
});

test("conta somente MUST verificável e mantém telas separadas", () => {
  const result = calculateProgress([
    base({ id: "RQ-1", estado: "CI_VERIFIED", nivel_ci: "branch", sha: "abc", evidencia: "teste", data: "2026-12-30" }),
    base({ id: "RQ-2", estado: "PARTIAL" }),
    base({ id: "RQ-3", prioridade: "SHOULD", estado: "CI_VERIFIED", nivel_ci: "branch", sha: "abc", evidencia: "teste", data: "2026-12-30" }),
    base({ id: "RQ-53", estado: "NAO_APLICAVEL" }),
    base({ id: "RQ-4", portao: "POS_PILOTO", estado: "CI_VERIFIED", nivel_ci: "branch", sha: "abc", evidencia: "teste", data: "2026-12-30" }),
  ], [{ id: "TELA-X", estado: "PASS", nivel_ci: "manual", sha: "abc", evidencia: "imagem", data: "2026-12-30", portao: "G-BASE" }]);
  assert.deepEqual(result.produto.numerador, 1);
  assert.deepEqual(result.produto.denominador, 2);
  assert.deepEqual(result.produto.percentual, 50);
  assert.equal(result.produto.porPortao["G-BASE"].sha, "abc");
  assert.equal(result.telas.numerador, 1);
  assert.equal(result.telas.denominador, 1);
});

test("recusa PASS ou CI_VERIFIED sem prova de matriz", () => {
  assert.throws(() => calculateProgress([
    base({ estado: "PASS", sha: "abc" }),
  ], []), /Linha verificável sem SHA, evidência, data ou nível CI/);
});

test("informa SHA misto sem esconder a divergência", () => {
  const result = calculateProgress([
    base({ id: "RQ-1", estado: "PASS", nivel_ci: "manual", sha: "abc", evidencia: "a", data: "2026-12-30" }),
    base({ id: "RQ-2", estado: "CI_VERIFIED", nivel_ci: "branch", sha: "def", evidencia: "b", data: "2026-12-30" }),
  ], []);
  assert.equal(result.produto.sha, "MIXED");
  assert.deepEqual(result.produto.shas, ["abc", "def"]);
});
