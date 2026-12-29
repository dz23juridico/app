// Fetch source notices for the pinned Windows-native services.
// This is metadata only; it never downloads or executes service binaries.
import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";

const [destination] = process.argv.slice(2);
if (!destination) throw new Error("Usage: fetch-windows-service-notices.mjs DESTINATION");
const entries = [
  {
    filename: "postgresql-COPYRIGHT",
    component: "PostgreSQL",
    version: "17.12",
    source: "https://github.com/postgres/postgres/tree/REL_17_12",
    sourceArchive: "https://github.com/postgres/postgres/archive/refs/tags/REL_17_12.tar.gz",
    notice: "https://raw.githubusercontent.com/postgres/postgres/REL_17_12/COPYRIGHT",
  },
  {
    filename: "postgrest-LICENSE",
    component: "PostgREST",
    version: "v14.12",
    source: "https://github.com/PostgREST/postgrest/tree/v14.12",
    sourceArchive: "https://github.com/PostgREST/postgrest/archive/refs/tags/v14.12.tar.gz",
    notice: "https://raw.githubusercontent.com/PostgREST/postgrest/v14.12/LICENSE",
  },
  {
    filename: "gotrue-LICENSE",
    component: "Supabase Auth / GoTrue",
    version: "4fa66ba71d8c55b5c95cd5635766ed8bbae6d96a",
    source: "https://github.com/supabase/auth/tree/4fa66ba71d8c55b5c95cd5635766ed8bbae6d96a",
    sourceArchive: "https://github.com/supabase/auth/archive/4fa66ba71d8c55b5c95cd5635766ed8bbae6d96a.tar.gz",
    notice: "https://raw.githubusercontent.com/supabase/auth/4fa66ba71d8c55b5c95cd5635766ed8bbae6d96a/LICENSE",
  },
];
await fs.mkdir(destination, { recursive: true });
const sources = [];
for (const entry of entries) {
  const response = await fetch(entry.notice, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`Não foi possível obter a licença de ${entry.component}: HTTP ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length < 100 || bytes.length > 256 * 1024 || bytes.toString("utf8").includes("<html")) {
    throw new Error(`Aviso inválido de ${entry.component}`);
  }
  const target = path.join(destination, entry.filename);
  await fs.writeFile(`${target}.tmp`, bytes);
  await fs.rename(`${target}.tmp`, target);
  sources.push({ ...entry, sha256: createHash("sha256").update(bytes).digest("hex") });
}
await fs.writeFile(path.join(destination, "sources.json"), JSON.stringify({ formatVersion: 1, platform: "windows-amd64", sources }, null, 2) + "\n");
console.log(`Fetched ${sources.length} Windows service notices into ${destination}`);
