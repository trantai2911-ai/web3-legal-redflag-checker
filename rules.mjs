/**
 * 12-rule Web3, Token & dApp Legal Red-Flag Scanner ruleset.
 * Mirrors CiteLens's client-side browser scanner: https://trantai2911-ai.github.io/citelens-landing/tools/web3-token-risk-checker.html
 * Educational diagnostic tool only — not legal, tax, or investment advice.
 */

export const WEB3_RED_FLAG_RULES = [
  {
    id: 'howey-profit-promise',
    title: 'Howey / Securities Red Flag: Guaranteed Yield or Price-Appreciation Claims',
    severity: 'high',
    penalty: 16,
    pattern: /(guaranteed\s+(apy|apr|returns?|yield|profit)|passive\s+income|100x|10x\s+potential|price\s+will\s+(skyrocket|go\s+up)|risk[- ]free\s+yield|buy\s+now\s+before\s+moon)/i,
    remediation: 'Remove ROI/price promises immediately and frame {{TOKEN_SYMBOL}} strictly around live technical utility and zero profit expectation (Template 02 & Template 10).',
  },
  {
    id: 'unlicensed-investment-language',
    title: 'Financial / Investment Advice & Equity Framing on Token Sale',
    severity: 'high',
    penalty: 15,
    pattern: /(invest\s+in\s+(our|this)\s+token|shareholders?\s+of\s+the\s+protocol|dividend\s+payouts?\s+to\s+holders|acts?\s+as\s+your\s+financial\s+advis|guaranteed\s+exchange\s+listing)/i,
    remediation: 'Replace equity/investment language with non-investment risk disclosures and an explicit "Not financial, investment, or legal advice" notice (Template 02).',
  },
  {
    id: 'undisclosed-kol-shilling',
    title: 'FTC / ASA / MiCA Violation: Undisclosed Paid Shilling or Stealth Promo',
    severity: 'high',
    penalty: 12,
    pattern: /(do\s+not\s+disclose\s+sponsorship|skip\s+#?ad\s+tags?|organic\s+only\s+despite\s+payment|shill\s+as\s+unpaid\s+fan)/i,
    remediation: 'Require clear above-the-fold #Ad / "Sponsored by..." disclosures and ban ROI claims in every KOL agreement (Template 08).',
  },
  {
    id: 'custodial-fiduciary-trap',
    title: 'Implied Custody or Broker-Dealer Liability Exposure',
    severity: 'high',
    penalty: 12,
    pattern: /(we\s+(custody|safeguard|manage)\s+your\s+private\s+keys|guaranteed\s+transaction\s+execution|we\s+execute\s+trades\s+on\s+your\s+behalf|insured\s+against\s+smart[- ]contract\s+hacks)/i,
    remediation: 'State clearly that the frontend is a purely non-custodial software interface and users sign transactions directly with self-hosted wallets (Template 01).',
  },
  {
    id: 'zero-vesting-cliff',
    title: 'Day-1 Unlocked Advisor / Contributor Token Dump Risk',
    severity: 'medium',
    penalty: 9,
    pattern: /(100%\s+unlocked\s+at\s+(tge|day\s+1)|no\s+vesting\s+cliff|vests?\s+immediately\s+upon\s+signing\s+advisor)/i,
    remediation: 'Enforce a standard multi-year vesting schedule, 6–12 month cliff, and post-TGE lockup in advisor warrants (Template 07).',
  },
  {
    id: 'gdpr-blockchain-conflict',
    title: 'Impossible On-Chain Deletion Promise (GDPR Immutability Clash)',
    severity: 'medium',
    penalty: 9,
    pattern: /(we\s+can\s+delete\s+all\s+blockchain\s+transactions\s+upon\s+request|guarantee\s+full\s+erasure\s+of\s+on[- ]chain\s+wallet\s+history)/i,
    remediation: 'Distinguish off-chain logs (deletable) from immutable public blockchain transactions that cannot be erased under GDPR (Template 03).',
  },
  {
    id: 'audit-guarantee-claim',
    title: 'Misleading "100% Hack-Proof / Audited Safe" Warranty',
    severity: 'medium',
    penalty: 8,
    pattern: /(100%\s+hack[- ]?proof|audit\s+guarantees?\s+zero\s+bugs|mathematically\s+impossible\s+to\s+exploit)/i,
    remediation: 'Frame security audits strictly as point-in-time reviews without zero-day warranties, backed by an ongoing Bug Bounty Safe Harbor (Templates 04 & 05).',
  },
  {
    id: 'unlimited-dapp-liability',
    title: 'Uncapped Frontend Liability for Gas, MEV, or Bridge Exploits',
    severity: 'high',
    penalty: 11,
    pattern: /(operator\s+accepts?\s+unlimited\s+liability|reimburse\s+all\s+mev(\s+and\s+slippage)?|liable\s+for\s+any\s+and\s+all\s+lost\s+crypto\s+assets)/i,
    remediation: 'Include explicit blockchain/MEV/oracle risk assumption and cap interface liability at 12 months of interface fees or $100 USD (Template 01).',
  },
  {
    id: 'sanctions-bypass-language',
    title: 'Sanctions / OFAC Screening Gap or VPN Circumvention Tolerance',
    severity: 'high',
    penalty: 12,
    pattern: /(sanctioned\s+jurisdictions?\s+welcome|no\s+ofac\s+or\s+geo[- ]?blocking|use\s+a\s+vpn\s+to\s+access\s+restricted)/i,
    remediation: 'Add explicit OFAC/EU/UN sanctions eligibility warranties and strict anti-VPN circumvention prohibitions (Template 01 & Template 10).',
  },
  {
    id: 'nft-ip-ambiguity',
    title: 'Unbounded or Conflicting NFT Commercial IP Grant',
    severity: 'medium',
    penalty: 6,
    pattern: /(nft\s+transfers?\s+all\s+brand\s+trademarks\s+permanently|original\s+seller\s+keeps\s+commercial\s+rights\s+after\s+selling\s+nft)/i,
    remediation: 'Separate token ownership from brand trademarks, set a clear annual commercial revenue cap, and terminate holder rights upon on-chain transfer (Template 09).',
  },
  {
    id: 'anon-bounty-payout-risk',
    title: 'Sanctions-Unsafe Anonymous Bug Bounty Cashout Promise',
    severity: 'low',
    penalty: 5,
    pattern: /(no\s+kyc\s+or\s+sanctions\s+checks?\s+ever\s+for\s+million[- ]dollar\s+bounties|anonymous\s+payouts?\s+to\s+any\s+country)/i,
    remediation: 'Gate bug bounty and DAO grant payouts behind mandatory OFAC/sanctions screening and clear PoC safe harbor rules (Templates 05 & 06).',
  },
  {
    id: 'copyleft-grant-trap',
    title: 'Unverified Open-Source License or Missing DAO Grant Deliverable Gate',
    severity: 'low',
    penalty: 5,
    pattern: /(upfront\s+100%\s+grant\s+before\s+code\s+delivery|grant\s+includes\s+agpl\s+proprietary\s+code\s+without\s+review)/i,
    remediation: 'Tie DAO grants to milestone PR acceptance, MIT/Apache 2.0 permissive licensing, and clean wallet settlement terms (Template 06).',
  },
];

/**
 * Analyze plain text or Markdown for Web3 regulatory & operational red flags
 * plus missing non-custodial / OFAC / non-advice / liability cap safeguards.
 */
export function analyzeWeb3Text(rawText) {
  const text = String(rawText || '').trim();
  if (!text) {
    return {
      wordCount: 0,
      score: 0,
      grade: 'N/A',
      findings: [],
      missingSafeguards: [],
      summary: 'Provide dApp Terms, Token Whitepaper pitch, KOL brief, or DAO Grant text to check 12 Web3 regulatory & operational red flags.',
    };
  }

  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const findings = [];
  let penaltyTotal = 0;

  for (const rule of WEB3_RED_FLAG_RULES) {
    const match = text.match(rule.pattern);
    if (match) {
      findings.push({
        id: rule.id,
        title: rule.title,
        severity: rule.severity,
        penalty: rule.penalty,
        excerpt: match[0],
        remediation: rule.remediation,
      });
      penaltyTotal += rule.penalty;
    }
  }

  const missingSafeguards = [];
  if (!/(non[- ]custodial|self[- ]hosted\s+wallet|do\s+not\s+(hold\s+)?custody)/i.test(text)) {
    missingSafeguards.push('No explicit non-custodial / self-hosted wallet disclaimer detected (Template 01).');
    penaltyTotal += 6;
  }
  if (!/(ofac|sanction(ed|s)?\s+(jurisdiction|list|person)|restricted\s+jurisdiction)/i.test(text)) {
    missingSafeguards.push('No OFAC / sanctions compliance or restricted-jurisdiction warranty detected (Templates 01 & 10).');
    penaltyTotal += 5;
  }
  if (!/(not\s+(constitute\s+)?(financial|investment|legal)[^.\n]{0,35}advice|no\s+investment\s+advice|utility[- ]only)/i.test(text)) {
    missingSafeguards.push('No explicit "not financial / investment / legal advice" disclaimer detected (Template 02).');
    penaltyTotal += 5;
  }
  if (!/(limitation\s+of\s+liability|aggregate\s+liability|liability\s+cap)/i.test(text)) {
    missingSafeguards.push('No Limitation of Liability cap clause detected (Template 01).');
    penaltyTotal += 4;
  }

  const score = Math.max(0, Math.min(100, 100 - penaltyTotal));
  const grade = score >= 90 ? 'A' : score >= 75 ? 'B' : score >= 55 ? 'C' : 'HIGH RISK';

  return {
    wordCount,
    score,
    grade,
    findings,
    missingSafeguards,
    summary: findings.length === 0 && missingSafeguards.length === 0
      ? 'Zero automated Web3 red flags matched across all 12 compliance rules.'
      : `Detected ${findings.length} Web3 red-flag pattern(s) and ${missingSafeguards.length} missing safeguard(s).`,
  };
}
