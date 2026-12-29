import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const desktop = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const stack = path.join(desktop, "local-stack");

const required = [
  ["PostgreSQL", path.join(stack, "bin", "pg", "bin", "postgres.exe"), "file"],
  ["PostgREST", path.join(stack, "bin", "postgrest.exe"), "file"],
  ["GoTrue", path.join(stack, "bin", "gotrue.exe"), "file"],
  ["migrações GoTrue", path.join(stack, "bin", "gotrue-migrations"), "directory"],
  ["avisos das fontes", path.join(stack, "bin", "notices", "sources.json"), "file"],
];

const missing = [];
for (const [name, file, expectedType] of required) {
  try {
    const stat = await fs.stat(file);
    const valid = expectedType === "directory" ? stat.isDirectory() : stat.isFile();
    if (!valid) missing.push(`${name}: tipo inválido (esperado ${expectedType})`);
  } catch (error) {
    if (error.code === "ENOENT") missing.push(`${name}: ${file}`);
    else throw error;
  }
}

if (missing.length) {
  console.error("Empacotamento Windows local recusado: a pilha nativa não está completa.");
  for (const item of missing) console.error(`- ${item}`);
  console.error("Prepare os serviços fixados e execute novamente; nenhum instalador válido foi autorizado.");
  process.exitCode = 1;
} else {
  console.log("Pilha nativa Windows completa; empacotamento local autorizado.");
}
