# signito-docs

Signito Protocol Documentation — React + Vite site covering the full architecture, API reference, and developer guides.

**Live:** [docs.signito.org](https://docs.signito.org)  
**App:** [app.signito.org](https://app.signito.org)

---

## Contents

| Page | Description |
|---|---|
| **Overview** | Protocol architecture, trust model, system diagram |
| **Quick Start** | Connect wallet, shield SOL, withdraw — step by step |
| **Programs** | On-chain instructions, PDA derivation, account structures |
| **API Reference** | Full REST API docs with request/response examples |
| **FAQ** | Common questions on privacy, security, key management |

---

## Protocol Summary

Signito is a non-custodial transaction privacy protocol on Solana with three core features:

### SafeVault
Shields SOL into a vault PDA controlled by a PBKDF2-derived OTS hash chain. The vault code never leaves the browser. Each withdrawal reveals one preimage and advances the chain tip on-chain.

### StealthSend
Commitment-nullifier pool. The sender stores only `sha256(nullifier)` server-side. The receiver reveals the nullifier to claim, with no on-chain link between sender and recipient.

### AirSign
Ed25519-signed offline vouchers. The issuer signs a 64-byte message with Phantom, packages it as a claim URL or QR code. The recipient claims without the issuer being online.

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
pnpm dev   # → http://localhost:3000
```

## Build

```bash
pnpm build
# Output: dist/
```

---

## Related Repositories

| Repo | Description |
|---|---|
| [signito-programs](https://github.com/signitoprivacy/signito-programs) | Anchor/Rust smart contract |
| [signito-app](https://github.com/signitoprivacy/signito-app) | Shield dApp frontend |
| [signito-api](https://github.com/signitoprivacy/signito-api) | Backend API server |

---

## License

MIT
