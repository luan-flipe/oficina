#!/usr/bin/env node
// Scans a human-copy-reviewer output file for leftover tells.
// - Em dash (U+2014): anywhere in the file. Zero allowed.
// - Banned phrases: only in the revised text section ("Revised text" or
//   "Texto revisado"), because the findings quote the source on purpose.
//   If the file has no such section, the whole file is scanned.
// Usage: node evals/check.mjs <output-file> [more files...]
// Exit code 1 on any hit.

import { readFileSync } from "node:fs";

const EM_DASH = String.fromCharCode(0x2014);

const BANNED = [
  // English
  "in today's fast-paced world", "in the digital age", "whether you're",
  "unlock", "seamless", "robust", "elevat", "game-changer", "game-changing",
  "cutting-edge", "leverag", "empower", "delve", "it's worth noting",
  "at the end of the day", "here's the thing", "it's not just", "not just a",
  "the result?", "the best part?", "the problem?",
  "truly", "incredibly", "really", "extremely",
  // PT-BR
  "no mundo de hoje", "nos dias de hoje", "em um mundo cada vez mais",
  "seja você", "vale ressaltar", "é importante destacar", "eleve", "elevar",
  "desbloque", "potencializ", "alavanc", "jornada", "transformador",
  "solução completa", "não é só", "não somos só", "mais do que uma",
  "o resultado?", "o melhor?", "o melhor:", "o segredo?",
  "extremamente", "realmente", "incrivelmente",
];

// Match whole words or word starts, Unicode aware (JS \b is ASCII only).
function phraseRegex(p) {
  const esc = p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const endsWithLetter = /\p{L}$/u.test(p);
  const prefixOnly = ["desbloque", "potencializ", "alavanc", "elevat", "leverag", "empower", "elevar"].includes(p);
  const tail = endsWithLetter && !prefixOnly ? "(?!\\p{L})" : "";
  return new RegExp(`(?<!\\p{L})${esc}${tail}`, "iu");
}

function revisedSection(text) {
  const m = text.match(/^#+\s*(Revised text|Texto revisado)\s*$/im);
  if (!m) return { body: text, offset: 0 };
  const start = m.index + m[0].length;
  const rest = text.slice(start);
  const next = rest.search(/^##\s+(Notes|Notas)\s*$/im);
  return { body: next === -1 ? rest : rest.slice(0, next), offset: start };
}

function lineOf(text, index) {
  return text.slice(0, index).split("\n").length;
}

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error("Usage: node evals/check.mjs <output-file> [more files...]");
  process.exit(2);
}

let hits = 0;
for (const file of files) {
  const text = readFileSync(file, "utf8");
  const found = [];

  let i = text.indexOf(EM_DASH);
  while (i !== -1) {
    found.push(`line ${lineOf(text, i)}: em dash (U+2014)`);
    i = text.indexOf(EM_DASH, i + 1);
  }

  const { body, offset } = revisedSection(text);
  for (const p of BANNED) {
    const re = new RegExp(phraseRegex(p).source, "giu");
    for (const m of body.matchAll(re)) {
      found.push(`line ${lineOf(text, offset + m.index)}: banned phrase "${p}"`);
    }
  }

  if (found.length) {
    hits += found.length;
    console.log(`FAIL ${file}`);
    for (const f of found) console.log(`  ${f}`);
  } else {
    console.log(`PASS ${file}`);
  }
}

process.exit(hits ? 1 : 0);
