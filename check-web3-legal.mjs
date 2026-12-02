#!/usr/bin/env node
/**
 * Zero-dependency CLI to scan Web3 dApp Terms, token docs, KOL briefs, and DAO grants
 * for 12 regulatory & operational red flags before launch / TGE.
 * Educational diagnostic tool only — not legal, tax, or investment advice.
 */

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { analyzeWeb3Text } from './rules.mjs';

const SUPPORTED_EXTS = new Set(['.md', '.txt', '.mdx', '.html', '.htm']);

function collectTargets(targetPath) {
  const abs = path.resolve(targetPath);
  if (!fs.existsSync(abs)) {
    throw new Error(`Path not found: ${targetPath}`);
  }
  const stat = fs.statSync(abs);
  if (stat.isFile()) {
    return [abs];
  }
  const files = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (SUPPORTED_EXTS.has(path.extname(entry.name).toLowerCase())) {
        files.push(full);
      }
    }
  };
  walk(abs);
  return files.sort();
}

export function stripHtmlIfNeeded(filePath, raw) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext !== '.html' && ext !== '.htm') return raw;
  return raw
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function runCli(argv, io = { stdout: process.stdout, stderr: process.stderr, stdinText: null }) {
  const args = [...argv];
  if (args.includes('--help') || args.includes('-h') || args.length === 0) {
    io.stdout.write(
      `web3-legal-redflag-checker — Zero-dependency Web3 pre-launch compliance scanner\n\n` +
        `Usage:\n` +
        `  node check-web3-legal.mjs <file-or-dir>... [--json] [--fail-on-high]\n` +
        `  cat docs/tokenomics.md | node check-web3-legal.mjs --stdin [--json] [--fail-on-high]\n\n` +
        `Options:\n` +
        `  --json          Output structured JSON report\n` +
        `  --fail-on-high  Exit code 1 if any document has HIGH severity findings or Grade HIGH RISK\n` +
        `  --stdin         Read text from standard input\n` +
        `  -h, --help      Show help\n\n` +
        `Free Browser Scanner: https://trantai2911-ai.github.io/citelens-landing/tools/web3-token-risk-checker.html\n` +
        `10-Template Legal Vault ($49): https://trantai2911-ai.github.io/citelens-landing/web3-legal-vault/\n`
    );
    return 0;
  }

  const jsonMode = args.includes('--json');
  const failOnHigh = args.includes('--fail-on-high');
  const useStdin = args.includes('--stdin');
  const paths = args.filter((a) => !a.startsWith('-'));

  const inputs = [];
  if (useStdin) {
    const raw = io.stdinText !== null ? io.stdinText : fs.readFileSync(0, 'utf8');
    inputs.push({ target: '<stdin>', text: raw });
  } else {
    for (const p of paths) {
      for (const file of collectTargets(p)) {
        const raw = fs.readFileSync(file, 'utf8');
        inputs.push({ target: file, text: stripHtmlIfNeeded(file, raw) });
      }
    }
  }

  if (inputs.length === 0) {
    io.stderr.write('No matching .md/.txt/.mdx/.html files found to scan.\n');
    return 1;
  }

  const reports = inputs.map((item) => ({
    target: item.target,
    ...analyzeWeb3Text(item.text),
  }));

  const hasHighRisk = reports.some(
    (r) => r.grade === 'HIGH RISK' || r.findings.some((f) => f.severity === 'high')
  );

  if (jsonMode) {
    io.stdout.write(`${JSON.stringify({ tool: 'web3-legal-redflag-checker', reports }, null, 2)}\n`);
  } else {
    for (const r of reports) {
      io.stdout.write(`\n=== ${r.target} ===\n`);
      io.stdout.write(`Score: ${r.score}/100 (Grade ${r.grade}) | Words: ${r.wordCount}\n`);
      io.stdout.write(`${r.summary}\n`);
      for (const f of r.findings) {
        io.stdout.write(`  [${f.severity.toUpperCase()}] ${f.title}\n`);
        io.stdout.write(`    Matched: "${f.excerpt}"\n`);
        io.stdout.write(`    Fix: ${f.remediation}\n`);
      }
      for (const ms of r.missingSafeguards) {
        io.stdout.write(`  [MISSING SAFEGUARD] ${ms}\n`);
      }
    }
    io.stdout.write('\nEducational diagnostic only — not legal advice.\n');
  }

  return failOnHigh && hasHighRisk ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    process.exitCode = runCli(process.argv.slice(2));
  } catch (err) {
    process.stderr.write(`Error: ${err.message}\n`);
    process.exitCode = 1;
  }
}
