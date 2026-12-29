// Cross-platform staging for the application half of the local stack.
// Native binaries must already have passed the platform-specific preparation.
import fs from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const desktop = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repo = path.resolve(desktop, "..");
const stack = path.join(desktop, "local-stack");
const app = path.join(stack, "app");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

function exists(file) { return fs.access(file).then(() => true, () => false); }
function run(command, args, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, stdio: "inherit", shell: process.platform === "win32" && command.toLowerCase().endsWith(".cmd") });
    child.once("error", reject);
    child.once("exit", (code, signal) => code === 0
      ? resolve()
      : reject(new Error(`${command} ${args.join(" ")} terminou com ${signal ?? `código ${code}`}`)));
  });
}
async function requireFile(file, message) {
  if (!await exists(file)) throw new Error(message);
}

await requireFile(path.join(stack, "bin", "pg", "bin", "postgres.exe"), "PostgreSQL Windows ausente: prepare e copie os serviços locais antes de stage.");
await requireFile(path.join(stack, "bin", "postgrest.exe"), "PostgREST Windows ausente.");
await requireFile(path.join(stack, "bin", "gotrue.exe"), "GoTrue Windows ausente.");
await requireFile(path.join(stack, "bin", "gotrue-migrations"), "Migrações GoTrue ausentes.");
await requireFile(path.join(repo, "backend", "dist", "index.js"), "Execute local:build antes de local:stage.");
await requireFile(path.join(repo, "backend", "dist", "skill-catalog", "catalog.json"), "Catálogo offline ausente; execute local:build.");
await requireFile(path.join(repo, "frontend", ".next", "standalone", "frontend", "server.js"), "Frontend standalone ausente; execute local:build.");
await requireFile(path.join(stack, "bin", "notices", "sources.json"), "Avisos das fontes nativas ausentes.");

// The relocation helper is Mach-O-specific. Windows PostgREST is already a
// self-contained PE artifact and must not pass through macOS tooling.
if (process.platform === "darwin") {
  await run(process.execPath, [path.join(desktop, "scripts", "relocate-postgrest.mjs"), path.join(stack, "bin")], repo);
}
await fs.rm(app, { recursive: true, force: true });
await fs.mkdir(path.join(app, "backend"), { recursive: true });
await fs.mkdir(path.join(app, "frontend"), { recursive: true });
await run(process.execPath, [path.join(desktop, "scripts", "stage-source-notices.mjs"), app, path.join(stack, "bin", "notices")], repo);

const backend = path.join(app, "backend");
await fs.cp(path.join(repo, "backend", "dist"), path.join(backend, "dist"), { recursive: true });
for (const file of ["package.json", "package-lock.json", "schema.sql"]) {
  await fs.copyFile(path.join(repo, "backend", file), path.join(backend, file));
}
await fs.mkdir(path.join(backend, "scripts"), { recursive: true });
await fs.copyFile(path.join(repo, "backend", "scripts", "check-node-version.cjs"), path.join(backend, "scripts", "check-node-version.cjs"));
await fs.cp(path.join(repo, "backend", "migrations"), path.join(backend, "migrations"), { recursive: true });
await run(npm, ["ci", "--omit=dev", "--no-audit", "--no-fund"], backend);

const packageJson = JSON.parse(await fs.readFile(path.join(backend, "package.json"), "utf8"));
const aiPackages = Object.keys(packageJson.dependencies ?? {})
  .filter((name) => name === "ai" || name.startsWith("@ai-sdk/") || name === "@openrouter/ai-sdk-provider");
if (aiPackages.length) await run(npm, ["uninstall", "--omit=dev", "--no-audit", "--no-fund", ...aiPackages], backend);
await run(process.execPath, [path.join(desktop, "scripts", "bundle-backend.mjs"), backend], repo);
await fs.cp(path.join(repo, "frontend", ".next", "standalone"), path.join(app, "frontend"), { recursive: true });

async function prune(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const target = path.join(dir, entry.name);
    if (entry.isDirectory()) await prune(target);
    else if (/\.nft\.json$|\.(map|d\.ts|d\.mts|d\.cts|md)$/i.test(entry.name)
      && !/licen[cs]e|notice|copying|authors|third[-_]party/i.test(entry.name)) await fs.rm(target, { force: true });
  }
}
await prune(path.join(app, "frontend"));
console.log(`Pilha local staged em ${app}`);
