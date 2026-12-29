const test = require("node:test");
const assert = require("node:assert/strict");
const { legalSearchAuthorization, unavailable } = require("./legal-knowledge-bridge.cjs");

const base = { mode: "local", isMainFrame: true, senderOrigin: "http://localhost:42815", expectedOrigin: "http://localhost:42815" };

test("permite somente o frontend local na janela principal", () => {
  assert.equal(legalSearchAuthorization(base), true);
});

test("recusa modo remoto, popup e origem diferente", () => {
  assert.equal(legalSearchAuthorization({ ...base, mode: "remote" }), false);
  assert.equal(legalSearchAuthorization({ ...base, isMainFrame: false }), false);
  assert.equal(legalSearchAuthorization({ ...base, senderOrigin: "https://evil.example" }), false);
});

test("recusa valores de origem ausentes ou não textuais", () => {
  assert.equal(legalSearchAuthorization({ ...base, senderOrigin: undefined }), false);
  assert.equal(legalSearchAuthorization({ ...base, expectedOrigin: new URL(base.expectedOrigin) }), false);
});

test("estado indisponível não inclui caminho absoluto nem conteúdo", () => {
  assert.deepEqual(unavailable("not_authorized"), { state: "unavailable", reason: "not_authorized", results: [] });
});
