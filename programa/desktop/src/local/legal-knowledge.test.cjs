const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const zlib = require("node:zlib");
const { extractTarGz, safeRelativePath, readLegalKnowledge, searchLegalKnowledge } = require("./legal-knowledge.cjs");

function tarEntry(name, bytes, type = "0") {
  const header = Buffer.alloc(512);
  header.write(name, 0, 100, "utf8");
  header.write("0000644\0", 100, 8, "ascii");
  header.write((type === "5" ? "00000000000" : bytes.length.toString(8).padStart(11, "0")) + "\0", 124, 12, "ascii");
  header.write(type, 156, 1, "ascii");
  const body = type === "0" ? Buffer.concat([bytes, Buffer.alloc((512 - (bytes.length % 512)) % 512)]) : Buffer.alloc(0);
  return Buffer.concat([header, body]);
}

test("o acervo recusa travessia e caminhos Windows", () => {
  assert.throws(() => safeRelativePath("leis-do-brasil-x/../segredo"), /travessia|inseguro/);
  assert.throws(() => safeRelativePath("leis-do-brasil-x\\segredo"), /inválido/);
});

test("o extrator aceita apenas arquivos regulares sob a raiz do commit", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "dz23-law-test-"));
  const archive = path.join(root, "laws.tar.gz");
  const destination = path.join(root, "snapshot");
  await fs.mkdir(destination);
  const tar = Buffer.concat([
    tarEntry("leis-do-brasil-abc/LICENSE", Buffer.from("MIT")),
    Buffer.alloc(1024),
  ]);
  await fs.writeFile(archive, zlib.gzipSync(tar));
  const result = await extractTarGz(archive, destination, "abc");
  assert.equal(result.entries, 1);
  assert.equal(await fs.readFile(path.join(destination, "LICENSE"), "utf8"), "MIT");
  await fs.rm(root, { recursive: true, force: true });
});

test("o extrator recusa link simbólico no corpus", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "dz23-law-link-"));
  const archive = path.join(root, "laws.tar.gz");
  const destination = path.join(root, "snapshot");
  await fs.mkdir(destination);
  await fs.writeFile(archive, zlib.gzipSync(Buffer.concat([
    tarEntry("leis-do-brasil-abc/escape", Buffer.from("target"), "2"),
    Buffer.alloc(1024),
  ])));
  await assert.rejects(extractTarGz(archive, destination, "abc"), /link|tipo TAR/);
  await fs.rm(root, { recursive: true, force: true });
});

test("o acervo license-only não aparece como fonte consultável", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "dz23-law-license-only-"));
  const base = path.join(root, "knowledge", "leis-do-brasil");
  await fs.mkdir(path.join(base, "snapshots", "a".repeat(40)), { recursive: true });
  await fs.writeFile(path.join(base, "snapshots", "a".repeat(40), "LICENSE"), "MIT");
  await fs.writeFile(path.join(base, "current.json"), JSON.stringify({
    formatVersion: 1, state: "ready", repository: "https://github.com/dz23juridico/leis-do-brasil",
    commit: "a".repeat(40), archiveSha256: "b".repeat(64), contentStatus: "license-only",
  }));
  const loaded = await readLegalKnowledge(root);
  assert.equal(loaded.state, "unavailable");
  assert.deepEqual((await searchLegalKnowledge(root, "código civil")).results, []);
  await fs.rm(root, { recursive: true, force: true });
});

test("o manifesto adulterado não promove um arquivo de licença a corpus", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "dz23-law-manifest-") );
  const base = path.join(root, "knowledge", "leis-do-brasil");
  const commit = "a".repeat(40);
  const snapshot = path.join(base, "snapshots", commit);
  await fs.mkdir(snapshot, { recursive: true });
  await fs.writeFile(path.join(snapshot, "LICENSE"), "MIT");
  await fs.writeFile(path.join(base, "current.json"), JSON.stringify({
    formatVersion: 1, state: "ready", repository: "https://github.com/dz23juridico/leis-do-brasil",
    commit, archiveSha256: "b".repeat(64), contentStatus: "corpus", files: 1, entries: 1,
    expandedBytes: 3, directory: snapshot,
  }));
  const loaded = await readLegalKnowledge(root);
  assert.equal(loaded.state, "unavailable");
  assert.equal(loaded.reason, "snapshot_missing");
  await fs.rm(root, { recursive: true, force: true });
});

test("o manifesto não pode apontar para uma pasta fora do snapshot fixado", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "dz23-law-directory-") );
  const base = path.join(root, "knowledge", "leis-do-brasil");
  const commit = "c".repeat(40);
  const snapshot = path.join(base, "snapshots", commit);
  await fs.mkdir(snapshot, { recursive: true });
  await fs.writeFile(path.join(snapshot, "lei.txt"), "conteúdo sintético");
  await fs.writeFile(path.join(base, "current.json"), JSON.stringify({
    formatVersion: 1, state: "ready", repository: "https://github.com/dz23juridico/leis-do-brasil",
    commit, archiveSha256: "d".repeat(64), contentStatus: "corpus", files: 2, entries: 2,
    expandedBytes: 20, directory: path.join(root, "fora-do-snapshot"),
  }));
  const loaded = await readLegalKnowledge(root);
  assert.equal(loaded.state, "unavailable");
  await fs.rm(root, { recursive: true, force: true });
});

test("a consulta local retorna somente trechos do snapshot corpus", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "dz23-law-corpus-"));
  const base = path.join(root, "knowledge", "leis-do-brasil");
  const commit = "a".repeat(40);
  const snapshot = path.join(base, "snapshots", commit);
  await fs.mkdir(snapshot, { recursive: true });
  await fs.writeFile(path.join(snapshot, "lei.txt"), "Código Civil\nArtigo sintético sobre contratos.");
  await fs.writeFile(path.join(base, "current.json"), JSON.stringify({
    formatVersion: 1, state: "ready", repository: "https://github.com/dz23juridico/leis-do-brasil",
    commit, archiveSha256: "b".repeat(64), contentStatus: "corpus", directory: snapshot,
  }));
  const result = await searchLegalKnowledge(root, "código contratos");
  assert.equal(result.state, "ready");
  assert.equal(result.results.length, 1);
  assert.equal(result.results[0].path, "lei.txt");
  await fs.rm(root, { recursive: true, force: true });
});

test("a consulta rejeita termos vazios ou excessivos", async () => {
  await assert.rejects(searchLegalKnowledge("C:/não-existe", "ab"), /fora do limite/);
  await assert.rejects(searchLegalKnowledge("C:/não-existe", "x".repeat(201)), /fora do limite/);
});
