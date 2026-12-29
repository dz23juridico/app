// Cross-platform build for the application half of the self-contained stack.
// The native services are prepared separately and are never downloaded here.
import fs from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const desktop = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repo = path.resolve(desktop, "..");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

function run(command, args, cwd, env = process.env) {
  return new Promise((resolve, reject) => {
    // Node on Windows cannot spawn a .cmd file with shell:false on all
    // supported runtimes. The command and every argument here are fixed by
    // this script, so using the platform command shell is bounded safely.
    const child = spawn(command, args, { cwd, env, stdio: "inherit", shell: process.platform === "win32" && command.toLowerCase().endsWith(".cmd") });
    child.once("error", reject);
    child.once("exit", (code, signal) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} ${args.join(" ")} terminou com ${signal ?? `código ${code}`}`));
    });
  });
}

function cleanBuildEnv() {
  const keep = ["PATH", "PATHEXT", "SystemRoot", "WINDIR", "COMSPEC", "TEMP", "TMP", "USERPROFILE", "HOME", "APPDATA", "LOCALAPPDATA"];
  const env = Object.fromEntries(keep.flatMap((key) => process.env[key] === undefined ? [] : [[key, process.env[key]]]));
  Object.assign(env, {
    NEXT_OUTPUT_STANDALONE: "1",
    SENTRY_DISABLED: "true",
    NEXT_PUBLIC_SENTRY_DISABLED: "true",
    SENTRY_AUTH_TOKEN: "",
    SENTRY_ORG: "",
    SENTRY_PROJECT: "",
    NEXT_TELEMETRY_DISABLED: "1",
    NODE_OPTIONS: "--max-old-space-size=3072",
  });
  return env;
}

await run(npm, ["run", "build"], path.join(repo, "backend"));
await run(process.execPath, [path.join(desktop, "scripts", "bundle-skills.js")], repo);

const nextDir = path.join(repo, "frontend", ".next");
await fs.rm(nextDir, { recursive: true, force: true });
await run(npm, ["run", "build", "--", "--webpack"], path.join(repo, "frontend"), cleanBuildEnv());

const standalone = path.join(repo, "frontend", ".next", "standalone", "frontend");
await fs.rm(path.join(standalone, ".next", "static"), { recursive: true, force: true });
await fs.rm(path.join(standalone, "public"), { recursive: true, force: true });
await fs.cp(path.join(repo, "frontend", ".next", "static"), path.join(standalone, ".next", "static"), { recursive: true });
const publicDir = path.join(repo, "frontend", "public");
try {
  await fs.cp(publicDir, path.join(standalone, "public"), { recursive: true });
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
for (const entry of await fs.readdir(standalone)) {
  if (entry === ".env" || entry.startsWith(".env.")) await fs.rm(path.join(standalone, entry), { force: true });
}
console.log("Pilha de aplicação construída: backend dist + catálogo offline + frontend Next standalone");
