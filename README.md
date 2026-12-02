# web3-legal-redflag-checker

Zero-dependency Node.js CLI to catch **12 common Web3, Token & dApp legal compliance red flags** in Markdown/HTML docs, landing pages, KOL briefs, and DAO grant proposals **100% locally** before launch or TGE.

> Try the free instant browser version (no install required): **[Web3, Token & dApp Legal Red-Flag Scanner](https://trantai2911-ai.github.io/citelens-landing/tools/web3-token-risk-checker.html)**

## Why Use This in Pre-Launch / CI?
Founders and Web3 teams often ship risky wording in landing copy, Discord announcements, advisor agreements, or Terms of Service right before a token launch or audit:
- **Howey / Securities Promises** (`guaranteed APY`, `10x potential`, `passive income`)
- **Undisclosed KOL Shilling** (`skip #ad tags`, FTC / MiCA violations)
- **Implied Custody / Uncapped MEV Liability**
- **Sanctions / OFAC & VPN Circumvention Gaps**
- **Missing Essential Safeguards** (non-custodial notice, OFAC warranty, non-advice disclosure, limitation of liability cap)

## Quick Start

```bash
git clone https://github.com/trantai2911-ai/web3-legal-redflag-checker.git
cd web3-legal-redflag-checker

# Scan a folder of docs or HTML pages
node check-web3-legal.mjs ./docs --fail-on-high

# Scan via stdin with structured JSON output
cat token-pitch.md | node check-web3-legal.mjs --stdin --json
```

## 12 Automated Red-Flag Rules

| Rule ID | Severity | What It Catches |
| :--- | :--- | :--- |
| `howey-profit-promise` | HIGH | Guaranteed APY/yield, price appreciation promises |
| `unlicensed-investment-language` | HIGH | Equity/dividend framing or implied financial advice |
| `undisclosed-kol-shilling` | HIGH | Stealth paid promotion omitting `#Ad` / MiCA disclosures |
| `custodial-fiduciary-trap` | HIGH | Implied custody of keys or guaranteed execution |
| `unlimited-dapp-liability` | HIGH | Uncapped operator liability for MEV, gas, or bridges |
| `sanctions-bypass-language` | HIGH | OFAC screening gaps or VPN circumvention encouragement |
| `zero-vesting-cliff` | MEDIUM | 100% Day-1 / TGE unlocked advisor token dumps |
| `gdpr-blockchain-conflict` | MEDIUM | Impossible on-chain transaction deletion promises |
| `audit-guarantee-claim` | MEDIUM | Misleading "100% hack-proof" audit warranties |
| `nft-ip-ambiguity` | MEDIUM | Conflicting commercial IP / trademark assignments |
| `anon-bounty-payout-risk` | LOW | Unscreened anonymous million-dollar bounty payouts |
| `copyleft-grant-trap` | LOW | Upfront 100% grants or unreviewed AGPL code |

## Want Attorney-Structured Web3 Starter Templates?
If you want ready-to-customize Markdown legal starter templates covering Non-Custodial dApp Terms, Token Risk Disclosures, Web3 Privacy/GDPR, Audit Scope, Bug Bounty Safe Harbor, DAO Grants, Advisor Warrants, KOL Agreements, NFT IP, and Geo-Blocking SOP (plus placeholder CLI):
- **[Web3, Crypto & Token Founder Legal Vault ($49 one-time)](https://trantai2911-ai.github.io/citelens-landing/web3-legal-vault/)**

*Educational diagnostic tool only — not legal, tax, or investment advice. Always have licensed counsel in your jurisdiction review production contracts.*
