import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readSystemSnapshot } from "../../src/local/capacity.js";

const desktop = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const repo = path.resolve(desktop, "..");
const appDir = path.resolve(process.argv[2] ?? desktop);
const dataDir = path.resolve(process.argv[3] ?? path.join(desktop, "loc0-data"));
const output = process.argv[4] ? path.resolve(process.argv[4]) : null;
const requestedWorkers = process.argv[5] ? Number(process.argv[5]) : null;

const snapshot = readSystemSnapshot({ appDir, dataDir, workerCount: requestedWorkers });
snapshot.components = {
  nativePostgres: fs.existsSync(path.join(desktop, "local-stack", "bin", "pg")),
  postgrest: fs.existsSync(path.join(desktop, "local-stack", "bin", "postgrest.exe"))
    || fs.existsSync(path.join(desktop, "local-stack", "bin", "postgrest")),
  gotrue: fs.existsSync(path.join(desktop, "local-stack", "bin", "gotrue.exe"))
    || fs.existsSync(path.join(desktop, "local-stack", "bin", "gotrue")),
  backend: fs.existsSync(path.join(repo, "backend", "dist", "index.js")),
  frontendStandalone: fs.existsSync(path.join(repo, "frontend", ".next", "standalone")),
};
snapshot.limitStatus = "NOT_DEFINED";
snapshot.note = "LOC-0 raw baseline only; no minimum or recommended machine is declared until Windows clean-machine measurements are approved.";

if (output) {
  fs.mkdirSync(path.dirname(output), { recursive: true });
  const temp = `${output}.tmp-${process.pid}`;
  fs.writeFileSync(temp, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
  fs.renameSync(temp, output);
}

console.log(JSON.stringify(snapshot, null, 2));
