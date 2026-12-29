const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const zlib = require("node:zlib");
const { extractTarGz, safeRelativePath } = require("./legal-knowledge.cjs");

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
