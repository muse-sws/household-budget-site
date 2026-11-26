// main.ts — Hearth Ledger entry program (Node 22, standard library only).
//
// It copies this repository's app/ and screenshots/ into the output
// directory, then writes dossier.json with buildDossier from the vendored
// make.fun library. The output directory is cleaned first, but only its
// CONTENTS are removed, never the directory itself: the grader mounts
// /output as a writable directory on a read-only filesystem, so deleting
// it (and recreating it) fails with EACCES.
//
// It runs twice and writes the same bytes both times: the copy is a plain
// recursive copy in sorted order, and the dossier is deterministic for a
// given input.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Start from a clean output directory so a second run writes exactly
// the same bytes as the first, even if files were removed since.
// Only the CONTENTS are removed, never the directory itself.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir).sort()) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  cpSync(join(repoRoot, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});

writeFileSync(join(outDir, "dossier.json"), dossier);
console.log("wrote " + join(outDir, "dossier.json") + " (" + dossier.length + " bytes)");
