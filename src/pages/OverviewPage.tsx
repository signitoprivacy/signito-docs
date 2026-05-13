import { motion } from "framer-motion";

export default function OverviewPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-8"
    >
      <div>
        <div className="text-primary font-mono text-sm mb-4">SIGNITO PROTOCOL</div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-6">What is Signito</h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          Signito is a non-custodial transaction privacy protocol on Solana. It enables private transactions through three mechanisms: SafeVault (OTS Protocol), ZK privacy pools (StealthSend), and offline voucher signing (AirSign).
        </p>
      </div>

      <div className="space-y-6 mt-4">
        <h2 className="text-2xl font-heading font-bold border-b border-border pb-2">Three Features</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-border bg-card p-6 flex flex-col gap-3">
            <h3 className="font-heading text-xl font-bold">SafeVault</h3>
            <div className="text-sm font-mono text-muted-foreground mb-1">OTS Protocol Vault</div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Uses the OTS Protocol with PBKDF2-derived one-time signatures to shield and unshield SPL tokens securely.
            </p>
          </div>

          <div className="border border-border bg-card p-6 flex flex-col gap-3">
            <h3 className="font-heading text-xl font-bold">StealthSend</h3>
            <div className="text-sm font-mono text-muted-foreground mb-1">ZK Privacy Transfer</div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Uses Groth16 ZK proofs generated in-browser via snarkjs to enable anonymous pool deposits and withdrawals through SignitoRelay.
            </p>
          </div>

          <div className="border border-border bg-card p-6 flex flex-col gap-3">
            <h3 className="font-heading text-xl font-bold">AirSign</h3>
            <div className="text-sm font-mono text-muted-foreground mb-1">Offline Voucher Signing</div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Creates Ed25519-signed vouchers for offline-first token transfers via QR codes.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6 mt-8">
        <h2 className="text-2xl font-heading font-bold border-b border-border pb-2">How privacy works</h2>
        <div className="prose prose-invert max-w-none text-muted-foreground">
          <p className="leading-relaxed">
            Signito employs a fully non-custodial model. Funds are held in program-derived addresses (PDAs) where only valid cryptographic proofs or signature chains can authorize movement.
          </p>
          <ul className="space-y-4 mt-4 list-disc pl-5">
            <li><strong className="text-foreground">Vault Codes:</strong> Users derive one-time signatures locally via the OTS Protocol using a personal vault code. This code acts as the seed material for all operations. It never leaves the browser.</li>
            <li><strong className="text-foreground">ZK Commitments:</strong> To sever the link between sender and receiver, Signito utilizes a commitment/nullifier scheme. Deposits create a commitment in the pool, and withdrawals consume it via a ZK-SNARK proof without revealing the original depositor.</li>
            <li><strong className="text-foreground">Relay Network:</strong> SignitoRelay broadcasts transactions on behalf of users, paying gas fees and ensuring the withdrawing wallet does not need prior funding, preserving full anonymity.</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 border border-primary/30 bg-primary/5 p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
        <h2 className="text-lg font-heading font-bold mb-2">Current Status</h2>
        <p className="text-muted-foreground">
          Signito programs are in active development and pending deployment to Solana Mainnet. The API, relay infrastructure, and OTS vault logic are fully operational. On-chain execution of shield/unshield/claim transactions will be enabled once the programs pass audit and deploy.
        </p>
      </div>
    </motion.div>
  );
}
