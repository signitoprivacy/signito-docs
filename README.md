# signito-docs

Signito Protocol Documentation — a React + Vite site covering the full Signito architecture, API reference, and developer guides.

---

## Contents

| Page | Description |
|---|---|
| **Overview** | Protocol architecture, trust model, system diagram |
| **Quick Start** | Connect wallet, shield SOL, withdraw — step by step |
| **Programs** | On-chain program instructions, PDA derivation, account structures |
| **API Reference** | Full REST API docs with request/response examples |
| **FAQ** | Common questions on privacy, security, and key management |

---

## Protocol Summary

Signito is a non-custodial transaction privacy protocol on Solana with three core features:

### SafeVault (OTS Protocol)
Shields SOL into a vault PDA. Withdrawals use a PBKDF2-derived one-time signature hash chain — the vault code never leaves the browser. Each withdrawal reveals one preimage and advances the chain tip.

### StealthSend
Commitment-nullifier pool. The sender deposits SOL and stores only `sha256(nullifier)` on the server. The receiver reveals the nullifier to claim, creating no on-chain link between sender and recipient.

### AirSign
Ed25519-signed offline vouchers. The issuer signs a 64-byte message with Phantom, packages it as a shareable URL or QR code, and the recipient claims it later — even without internet at issuance time.

---

## Project Structure

```
signito-docs/
  src/
    pages/
      OverviewPage.tsx      Architecture and trust model
      QuickStartPage.tsx    Step-by-step user guide
      ProgramsPage.tsx      On-chain instruction reference
      ApiReferencePage.tsx  REST API documentation
      FaqPage.tsx           Frequently asked questions
    components/
      DocsLayout.tsx        Sidebar navigation layout
  public/
    signito-logo.png
    opengraph.jpg
```

---

## Getting Started

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
# Output: dist/
```

---

## License

MIT
