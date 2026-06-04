import { PageHeader, SectionTitle } from "@/components/DocComponents";
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

const FAQS = [
  {
    section: "Shielded Vault",
    items: [
      {
        q: "What happens if I forget my vault code?",
        a: "Your shielded balance becomes permanently inaccessible. There is no recovery mechanism, no backup, and no Signito support path that can help. The vault code never touches any server, so there is nothing to retrieve. Write it on paper and store it separately from your seed phrase before shielding any funds.",
      },
      {
        q: "How many withdrawals can I make before I run out of OTS depth?",
        a: "Exactly as many as your chain depth. If you shield with depth 32, you get 32 withdrawal operations. Each one consumes one level. You can check your remaining depth in the Shielded Vault tab. Refill the chain at any time before depth reaches zero by entering your vault code again.",
      },
      {
        q: "Can someone replay a used OTS pre-image?",
        a: "No. Each pre-image is valid for exactly one withdrawal. Once consumed, the chain tip advances and that pre-image can never satisfy the SHA-256 verification again. Replay attacks are cryptographically impossible.",
      },
      {
        q: "Can Signito freeze or confiscate my shielded tokens?",
        a: "No. There is no admin key or upgrade authority over vault PDAs. Moving funds from a vault requires a valid OTS pre-image that only you can produce. The Signito team has no mechanism to interfere with user funds.",
      },
    ],
  },
  {
    section: "StealthSend",
    items: [
      {
        q: "What is a secret note and how should I store it?",
        a: "The secret note is a 64-byte random value generated in your browser when you deposit. It encodes both the secret and nullifier needed to produce a Groth16 withdrawal proof. Store it like a seed phrase: write it down, keep it offline, and do not share it. If you lose it, the deposit cannot be withdrawn.",
      },
      {
        q: "How long does ZK proof generation take?",
        a: "3 to 8 seconds on a modern device. The Groth16 proof is generated entirely in-browser using snarkjs. No proof data is sent to any server before the final submission step.",
      },
      {
        q: "Does the withdrawal wallet need SOL for gas?",
        a: "No. SignitoRelay co-signs as fee payer for StealthSend withdrawals. You can withdraw to a completely fresh wallet with zero SOL balance. This prevents the gas-funding step from creating an on-chain link to your identity.",
      },
    ],
  },
  {
    section: "AirSign",
    items: [
      {
        q: "Can a voucher be claimed more than once?",
        a: "No. Each voucher contains a unique 32-byte nonce. Once claimed, the NullifierPDA for that nonce is created on-chain. Any subsequent claim attempt for the same nonce is rejected by the program.",
      },
      {
        q: "What happens to an expired voucher?",
        a: "Expired vouchers cannot be claimed. The program checks the expiry timestamp at claim time and rejects expired vouchers. The underlying aTokens are automatically released back to your vault balance after expiry.",
      },
      {
        q: "Do I need to be online when the recipient claims?",
        a: "No. AirSign is designed for asynchronous delivery. Once you generate the QR voucher, the recipient can claim at any time before expiry without any interaction from you.",
      },
    ],
  },
  {
    section: "Relay and Fees",
    items: [
      {
        q: "What is the protocol fee?",
        a: "Signito charges a 0.15% fee on each withdrawal. This is enforced transparently on-chain by the program and deducted from the withdrawal amount before funds reach the recipient. The fee is visible in the transaction before you confirm. There are no hidden charges beyond this rate.",
      },
      {
        q: "Who pays Solana network fees?",
        a: "SignitoRelay pays Solana gas for relay-eligible operations including StealthSend withdrawals and AirSign claims. Standard shield and deposit operations are paid by your wallet. You need at least 0.05 SOL for initial setup.",
      },
      {
        q: "Is there a rate limit on relay usage?",
        a: "Yes. The relay is limited to 10 transactions per wallet per hour. This resets automatically after the window expires.",
      },
      {
        q: "Does Signito log IP addresses?",
        a: "No. The relay does not log IP addresses for any relay operation. No correlation between IP and wallet address is stored.",
      },
    ],
  },
  {
    section: "Chains and Networks",
    items: [
      {
        q: "Which chains does Signito support?",
        a: "Signito is live on Solana Mainnet and Base Mainnet. Solana supports full SafeVault, StealthSend, and AirSign. Base mainnet runs SafeVault with SignitoPool v2.1.0 (0x949AFBF896b161b5d1E40FD77a4d32D0e427685d) and ShieldedETH sETH (0x78decA117eC6DAD3384E7a574F300edef5434688), both source-verified on Basescan. Ethereum mainnet, BNB Chain, and other EVM-compatible networks are on the roadmap.",
      },
      {
        q: "How does the Base chain implementation differ from Solana?",
        a: "The Base implementation uses two EVM contracts: ShieldedETH (an ERC-20 sToken) and SignitoPool (the OTS vault). The privacy mechanism is the same: shield sends ETH to the pool and mints shETH to a private stokenAddress, and withdrawal is split across two separate relayer transactions (burnAndQueue and processQueue) that share zero on-chain accounts. The OTS chain uses keccak256 instead of SHA-256 since keccak is native to the EVM.",
      },
      {
        q: "Does Base mainnet use Flashbots?",
        a: "Yes. On Base mainnet, all relayer write transactions are submitted through Flashbots Protect with hint=none. This keeps the burnAndQueue and processQueue transactions out of the public mempool entirely, preventing timing correlation before they confirm.",
      },
      {
        q: "Can I use the same vault code across Solana and Base?",
        a: "The vault code is chain-independent. However, the derived stokenAddress and OTS chain are different per chain because the derivation includes the wallet address, which differs between your Solana and EVM wallets. Treat each chain as a separate vault instance.",
      },
    ],
  },
  {
    section: "General",
    items: [
      {
        q: "Is Signito audited?",
        a: "The Solana program has been independently verified by OtterSec. Verification is live and publicly checkable at verify.osec.io. The Base contracts are source-verified on Basescan.",
      },
      {
        q: "Which tokens are supported?",
        a: "On Solana: Shielded Vault and StealthSend support any SPL token. AirSign currently supports SOL, USDC, and USDT. On Base: ETH is supported via the ShieldedETH contract. ERC-20 support is planned.",
      },
      {
        q: "Is the source code open?",
        a: "Yes. All Signito programs, relay infrastructure, and the frontend are open source at github.com/signitoprivacy.",
      },
    ],
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border bg-card overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-muted/40 transition-colors"
      >
        <span className="font-['Space_Grotesk'] font-semibold text-foreground text-sm leading-snug">
          {q}
        </span>
        {open ? (
          <ChevronDown size={16} className="text-primary shrink-0" />
        ) : (
          <ChevronRight size={16} className="text-muted-foreground shrink-0" />
        )}
      </button>
      {open && (
        <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-border pt-4">
          {a}
        </div>
      )}
    </div>
  );
}

export default function FaqPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Support"
        title="FAQ"
        subtitle="Answers to common questions about Shielded Vault, StealthSend, AirSign, and the relay."
      />

      {FAQS.map((section) => (
        <div key={section.section}>
          <SectionTitle>{section.section}</SectionTitle>
          <div className="flex flex-col gap-2">
            {section.items.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      ))}

      <div className="border border-border bg-card p-6">
        <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-2">
          Still have questions?
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Open an issue or start a discussion on GitHub.
        </p>
        <a
          href="https://github.com/signitoprivacy"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-['JetBrains_Mono'] border border-border px-4 py-2 text-foreground hover:border-primary hover:text-primary transition-colors"
        >
          github.com/signitoprivacy
        </a>
      </div>
    </div>
  );
}
