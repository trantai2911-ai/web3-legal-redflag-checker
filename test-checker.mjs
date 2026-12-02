import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { analyzeWeb3Text, WEB3_RED_FLAG_RULES } from './rules.mjs';
import { runCli } from './check-web3-legal.mjs';

function makeIo(stdinText = '') {
  let out = '';
  let err = '';
  return {
    stdinText,
    stdout: { write: (s) => { out += s; } },
    stderr: { write: (s) => { err += s; } },
    getOut: () => out,
    getErr: () => err,
  };
}

// 1. Ruleset integrity check
assert.equal(WEB3_RED_FLAG_RULES.length, 12, 'Must expose all 12 Web3 red-flag rules');

// 2. Clean compliant document gets 100/100 Grade A and exit code 0
const cleanDoc = `
This frontend is a strictly non-custodial software interface; users interact via self-hosted wallets.
Nothing on this site constitutes financial, investment, or legal advice; the token is utility-only.
Users represent they are not in an OFAC or restricted jurisdiction.
Limitation of liability applies to the maximum extent permitted by law.
`;
const cleanRes = analyzeWeb3Text(cleanDoc);
assert.equal(cleanRes.score, 100);
assert.equal(cleanRes.grade, 'A');
assert.equal(cleanRes.findings.length, 0);
assert.equal(cleanRes.missingSafeguards.length, 0);

const cleanIo = makeIo(cleanDoc);
const cleanCode = runCli(['--stdin', '--fail-on-high', '--json'], cleanIo);
assert.equal(cleanCode, 0);
const parsedClean = JSON.parse(cleanIo.getOut());
assert.equal(parsedClean.reports[0].score, 100);

// 3. High-risk token pitch fails under --fail-on-high and detects Howey + OFAC + KOL + Custody
const riskyDoc = `
Buy now before moon! Guaranteed APY 120% passive income if you invest in this token today.
Do not disclose sponsorship on Twitter promos and use a VPN to access restricted dApp features!
We custody your private keys and execute trades on your behalf!
`;
const riskyRes = analyzeWeb3Text(riskyDoc);
assert.equal(riskyRes.grade, 'HIGH RISK');
assert.ok(riskyRes.findings.some((f) => f.id === 'howey-profit-promise'));
assert.ok(riskyRes.findings.some((f) => f.id === 'undisclosed-kol-shilling'));
assert.ok(riskyRes.findings.some((f) => f.id === 'custodial-fiduciary-trap'));
assert.ok(riskyRes.findings.some((f) => f.id === 'sanctions-bypass-language'));
assert.equal(riskyRes.missingSafeguards.length, 4);

const riskyIo = makeIo(riskyDoc);
const riskyCode = runCli(['--stdin', '--fail-on-high'], riskyIo);
assert.equal(riskyCode, 1);
assert.match(riskyIo.getOut(), /HIGH RISK/);

// 4. Directory scan on temp folder works cleanly
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'web3-cli-test-'));
try {
  fs.writeFileSync(path.join(tmpDir, 'terms.md'), cleanDoc, 'utf8');
  const dirIo = makeIo();
  const dirCode = runCli([tmpDir, '--json', '--fail-on-high'], dirIo);
  assert.equal(dirCode, 0);
  const parsedDir = JSON.parse(dirIo.getOut());
  assert.equal(parsedDir.reports.length, 1);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

// 5. --help returns exit code 0 and mentions free browser scanner
const helpIo = makeIo();
assert.equal(runCli(['--help'], helpIo), 0);
assert.match(helpIo.getOut(), /web3-token-risk-checker\.html/);

console.log('ALL 5 TESTS PASS (web3-legal-redflag-checker)');
