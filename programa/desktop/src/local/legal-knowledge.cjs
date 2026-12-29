// Secure, versioned local snapshot of the public Brazilian legislation corpus.
// The downloaded repository is data only: no file from it is ever required or
// executed by Electron. A future legal-search service can read the installed
// snapshot through the manifest and apply its own indexing policy.
const fs = require("node:fs");
const fsp = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");
const zlib = require("node:zlib");
const { dataPaths } = require("./config");

const DEFAULT_CORPUS = Object.freeze({
  repository: "https://github.com/dz23juridico/leis-do-brasil",
  commit: "3d3b51d7f45f8b6f8e0b4891da1c811fead495a5",
  archiveUrl: "https://codeload.github.com/dz23juridico/leis-do-brasil/tar.gz/3d3b51d7f45f8b6f8e0b4891da1c811fead495a5",
  archiveSha256: "e8a475f48b7a8d1e1396e42c93a853c4ab089ec800c5eb010828f0fb02e6519e",
});

const MAX_ARCHIVE_BYTES = 512 * 1024 * 1024;
const MAX_EXPANDED_BYTES = 2 * 1024 * 1024 * 1024;
const MAX_ENTRIES = 250_000;
const ALLOWED_HOSTS = new Set(["codeload.github.com"]);

function legalKnowledgePaths(appOrRoot) {
  const root = typeof appOrRoot === "string" ? appOrRoot : dataPaths(appOrRoot).root;
  const base = path.join(root, "knowledge", "leis-do-brasil");
  return {
    base,
    snapshots: path.join(base, "snapshots"),
    current: path.join(base, "current.json"),
  };
}

function safeRelativePath(name) {
  if (typeof name !== "string" || !name || name.includes("\\") || name.startsWith("/")) {
    throw new Error("caminho inválido no acervo de leis");
  }
  const parts = name.split("/");
  if (parts.some((part) => !part || part === "." || part === ".." || part.endsWith(".") || part.endsWith(" "))) {
    throw new Error("caminho inseguro no acervo de leis");
  }
  const normalized = path.posix.normalize(name);
  if (normalized !== name || normalized.startsWith("../") || normalized === "..") {
    throw new Error("travessia de caminho no acervo de leis");
  }
  return parts.slice(1).join("/");
}

function octal(buffer, start, length) {
  const value = buffer.subarray(start, start + length).toString("ascii").replace(/\0.*$/, "").trim();
  if (!value) return 0;
  if (!/^[0-7]+$/.test(value)) throw new Error("cabeçalho TAR inválido");
  return Number.parseInt(value, 8);
}

async function extractTarGz(archiveFile, destination, commit) {
  const archive = await fsp.readFile(archiveFile);
  if (archive.length > MAX_ARCHIVE_BYTES) throw new Error("acervo de leis excede o limite de download");
  const tar = zlib.gunzipSync(archive);
  let offset = 0;
  let entries = 0;
  let total = 0;
  let sawEnd = false;
  const created = new Set();
  while (offset + 512 <= tar.length) {
    const header = tar.subarray(offset, offset + 512);
    offset += 512;
    if (header.every((byte) => byte === 0)) {
      sawEnd = true;
      break;
    }
    entries += 1;
    if (entries > MAX_ENTRIES) throw new Error("acervo de leis excede o limite de arquivos");
    const type = header[156] === 0 ? "0" : String.fromCharCode(header[156]);
    const size = octal(header, 124, 12);
    const padded = Math.ceil(size / 512) * 512;
    if (size > MAX_EXPANDED_BYTES || total + size > MAX_EXPANDED_BYTES || offset + padded > tar.length) {
      throw new Error("acervo de leis excede o limite de expansão");
    }
    // GitHub emits one harmless POSIX global header before the real members.
    // PAX extended headers are rejected because they can redefine paths.
    if (type === "g") {
      offset += padded;
      continue;
    }
    const rawName = header.subarray(0, 100).toString("utf8").replace(/\0.*$/, "");
    const prefix = header.subarray(345, 500).toString("utf8").replace(/\0.*$/, "");
    const name = (prefix ? `${prefix}/${rawName}` : rawName).replace(/\/+$/, "");
    if (name !== `leis-do-brasil-${commit}` && !name.startsWith(`leis-do-brasil-${commit}/`)) {
      throw new Error("raiz inesperada no acervo de leis");
    }
    const safe = safeRelativePath(name);
    if (!safe && type !== "5") throw new Error("raiz inválida no acervo de leis");
    const target = path.join(destination, safe);
    const destinationRoot = path.resolve(destination);
    const resolvedTarget = path.resolve(target);
    const root = destinationRoot + path.sep;
    if (resolvedTarget !== destinationRoot && !resolvedTarget.startsWith(root)) {
      throw new Error("saída do diretório do acervo de leis");
    }
    if (type === "5") {
      if (size !== 0) throw new Error("diretório TAR com tamanho inválido");
      await fsp.mkdir(target, { recursive: true });
    } else if (type === "0") {
      await fsp.mkdir(path.dirname(target), { recursive: true });
      const handle = await fsp.open(target, "wx");
      try { await handle.writeFile(tar.subarray(offset, offset + size)); }
      finally { await handle.close(); }
      created.add(safe);
      total += size;
    } else {
      throw new Error("acervo de leis contém link ou tipo TAR não permitido");
    }
    offset += padded;
  }
  if (!sawEnd || entries === 0 || created.size === 0) throw new Error("acervo de leis vazio ou TAR incompleto");
  return { entries, files: created.size, bytes: total, commit };
}

function validateArchiveUrl(value) {
  const url = new URL(value);
  if (url.protocol !== "https:" || !ALLOWED_HOSTS.has(url.hostname) || url.username || url.password || url.port) {
    throw new Error("origem do acervo de leis não autorizada");
  }
  return url;
}

async function downloadArchive(url, target, fetchImpl) {
  const requested = validateArchiveUrl(url);
  const response = await fetchImpl(requested, { redirect: "follow", signal: AbortSignal.timeout(120_000) });
  const finalUrl = validateArchiveUrl(response.url || requested.href);
  if (!response.ok || !response.body) throw new Error(`download do acervo de leis falhou (${response.status})`);
  const contentLength = Number(response.headers.get("content-length") ?? 0);
  if (contentLength > MAX_ARCHIVE_BYTES) throw new Error("download do acervo de leis excede o limite");
  const output = await fsp.open(target, "wx");
  const hash = crypto.createHash("sha256");
  let bytes = 0;
  try {
    for await (const chunk of response.body) {
      const data = Buffer.from(chunk);
      bytes += data.length;
      if (bytes > MAX_ARCHIVE_BYTES) throw new Error("download do acervo de leis excede o limite");
      hash.update(data);
      await output.write(data);
    }
  } finally { await output.close(); }
  return { bytes, sha256: hash.digest("hex"), finalUrl: finalUrl.href };
}

async function readCurrent(paths) {
  try {
    const manifest = JSON.parse(await fsp.readFile(paths.current, "utf8"));
    const snapshot = path.join(paths.snapshots, manifest.commit);
    const statusIsValid = manifest.contentStatus === "corpus" || manifest.contentStatus === "license-only";
    const countsAreValid = manifest.files === undefined ||
      (Number.isInteger(manifest.files) && manifest.files >= 1 &&
        Number.isInteger(manifest.entries) && manifest.entries >= manifest.files &&
        Number.isInteger(manifest.expandedBytes) && manifest.expandedBytes >= 0 &&
        manifest.contentStatus === (manifest.files > 1 ? "corpus" : "license-only"));
    const archiveHashIsValid = manifest.archiveSha256 === undefined || /^[0-9a-f]{64}$/.test(manifest.archiveSha256);
    const directoryIsCanonical = manifest.directory === undefined ||
      path.resolve(manifest.directory) === path.resolve(snapshot);
    if (manifest.formatVersion === 1 && manifest.state === "ready" && /^[0-9a-f]{40}$/.test(manifest.commit)
      && manifest.repository === DEFAULT_CORPUS.repository && statusIsValid && countsAreValid
      && archiveHashIsValid && directoryIsCanonical
      && await fsp.stat(snapshot).then((s) => s.isDirectory(), () => false)) {
      return { state: "ready", ...manifest, directory: snapshot };
    }
  } catch { /* absent or invalid state is repaired by a new atomic snapshot */ }
  return null;
}

async function readLegalKnowledge(appOrRoot) {
  const paths = legalKnowledgePaths(appOrRoot);
  const manifest = await readCurrent(paths);
  if (!manifest) return { state: "unavailable", reason: "snapshot_missing" };
  if (manifest.contentStatus !== "corpus") {
    return { state: "unavailable", reason: "corpus_not_available", manifest };
  }
  return { state: "ready", manifest };
}

function normalizeQuery(value) {
  if (typeof value !== "string") throw new Error("termo de consulta inválido");
  const query = value.trim().replace(/\s+/g, " ");
  if (query.length < 3 || query.length > 200) throw new Error("termo de consulta fora do limite");
  return query.toLocaleLowerCase("pt-BR");
}

async function searchLegalKnowledge(appOrRoot, value, options = {}) {
  const query = normalizeQuery(value);
  const loaded = await readLegalKnowledge(appOrRoot);
  if (loaded.state !== "ready") return { state: loaded.state, reason: loaded.reason, results: [] };
  const root = path.resolve(loaded.manifest.directory);
  const tokens = query.split(" ");
  const maxFiles = Math.min(Number(options.maxFiles) || 500, 500);
  const maxResults = Math.min(Number(options.maxResults) || 20, 50);
  const maxBytes = Math.min(Number(options.maxBytes) || 50 * 1024 * 1024, 50 * 1024 * 1024);
  const results = [];
  let inspectedFiles = 0;
  let inspectedBytes = 0;

  async function visit(directory) {
    if (results.length >= maxResults || inspectedFiles >= maxFiles || inspectedBytes >= maxBytes) return;
    const entries = await fsp.readdir(directory, { withFileTypes: true });
    for (const entry of entries) {
      if (results.length >= maxResults || inspectedFiles >= maxFiles || inspectedBytes >= maxBytes) return;
      const full = path.join(directory, entry.name);
      const resolved = path.resolve(full);
      if (resolved !== root && !resolved.startsWith(root + path.sep)) throw new Error("saída do diretório do acervo de leis");
      if (entry.isDirectory()) { await visit(full); continue; }
      if (!entry.isFile() || !/\.(?:txt|md|json|html?)$/i.test(entry.name)) continue;
      const stat = await fsp.stat(full);
      if (stat.size > maxBytes - inspectedBytes) continue;
      inspectedFiles += 1;
      inspectedBytes += stat.size;
      const text = (await fsp.readFile(full, "utf8")).toLocaleLowerCase("pt-BR");
      if (!tokens.every(token => text.includes(token))) continue;
      const first = Math.max(0, text.indexOf(tokens[0]) - 120);
      results.push({
        path: path.relative(root, full).replaceAll(path.sep, "/"),
        snippet: text.slice(first, first + 360),
      });
    }
  }

  await visit(root);
  return { state: "ready", results, inspectedFiles, inspectedBytes, truncated: inspectedFiles >= maxFiles || inspectedBytes >= maxBytes };
}

async function ensureLegalKnowledge(appOrRoot, options = {}) {
  const config = { ...DEFAULT_CORPUS, ...(options.config ?? {}) };
  const paths = legalKnowledgePaths(options.root ?? appOrRoot);
  const current = await readCurrent(paths);
  if (current && current.commit === config.commit && current.archiveSha256 === config.archiveSha256) return current;
  await fsp.mkdir(paths.snapshots, { recursive: true });
  const temp = await fsp.mkdtemp(path.join(paths.base, ".download-"));
  const archive = path.join(temp, "corpus.tar.gz");
  const snapshot = path.join(paths.snapshots, config.commit);
  const stagedSnapshot = path.join(paths.snapshots, `.staging-${config.commit}-${process.pid}`);
  try {
    const downloaded = await downloadArchive(config.archiveUrl, archive, options.fetchImpl ?? fetch);
    if (downloaded.sha256 !== config.archiveSha256) throw new Error("SHA-256 do acervo de leis divergente");
    await fsp.rm(stagedSnapshot, { recursive: true, force: true });
    await fsp.mkdir(stagedSnapshot, { recursive: false });
    const extracted = await extractTarGz(archive, stagedSnapshot, config.commit);
    if (await fsp.stat(snapshot).then(() => true, () => false)) {
      await fsp.rm(snapshot, { recursive: true, force: true });
    }
    await fsp.rename(stagedSnapshot, snapshot);
    const manifest = {
      formatVersion: 1,
      state: "ready",
      repository: config.repository,
      commit: config.commit,
      archiveUrl: config.archiveUrl,
      archiveSha256: downloaded.sha256,
      downloadedBytes: downloaded.bytes,
      installedAt: new Date().toISOString(),
      entries: extracted.entries,
      files: extracted.files,
      expandedBytes: extracted.bytes,
      contentStatus: extracted.files > 1 ? "corpus" : "license-only",
      directory: snapshot,
      license: "MIT",
    };
    const currentTemp = `${paths.current}.tmp-${process.pid}`;
    await fsp.writeFile(currentTemp, JSON.stringify(manifest, null, 2) + "\n", { encoding: "utf8", flag: "wx" });
    await fsp.rm(paths.current, { force: true });
    await fsp.rename(currentTemp, paths.current);
    return manifest;
  } finally {
    await fsp.rm(temp, { recursive: true, force: true });
    await fsp.rm(stagedSnapshot, { recursive: true, force: true });
  }
}

module.exports = {
  DEFAULT_CORPUS,
  legalKnowledgePaths,
  safeRelativePath,
  extractTarGz,
  readLegalKnowledge,
  searchLegalKnowledge,
  ensureLegalKnowledge,
};
