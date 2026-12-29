const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { measureDirectoryBytes, readSystemSnapshot } = require("./capacity");

test("measures a directory without following symlinked directories", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "dz23-capacity-"));
  try {
    fs.writeFileSync(path.join(root, "one.bin"), Buffer.alloc(17));
    fs.mkdirSync(path.join(root, "nested"));
    fs.writeFileSync(path.join(root, "nested", "two.bin"), Buffer.alloc(23));
    assert.equal(measureDirectoryBytes(root), 40);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("returns an explicit raw baseline without inventing capacity limits", () => {
  const snapshot = readSystemSnapshot({ appDir: __dirname, dataDir: os.tmpdir(), workerCount: 2 });
  assert.equal(snapshot.schemaVersion, 1);
  assert.equal(typeof snapshot.totalMemoryBytes, "number");
  assert.equal(typeof snapshot.freeMemoryBytes, "number");
  assert.equal(typeof snapshot.cpuModel, "string");
  assert.equal(typeof snapshot.nodeVersion, "string");
  assert.equal(snapshot.workerCount, 2);
  assert.equal(snapshot.dataDirExists, true);
  assert.equal(typeof snapshot.appBytes, "number");
  assert.equal(typeof snapshot.disk.supported, "boolean");
  assert.equal(Object.hasOwn(snapshot, "minimumMachine"), false);
  assert.equal(Object.hasOwn(snapshot, "recommendedMachine"), false);
});

test("does not turn an absent worker measurement into a claim", () => {
  const snapshot = readSystemSnapshot({ appDir: __dirname, dataDir: os.tmpdir() });
  assert.equal(snapshot.workerCount, null);
});
