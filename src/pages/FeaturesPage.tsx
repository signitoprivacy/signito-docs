import { PageHeader, SectionTitle, NextPage } from "@/components/DocComponents";

export default function FeaturesPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Introduction"
        title="Core Features"
        subtitle="Signito combines independent privacy and transaction-security mechanisms across Solana and Base. Each addresses a distinct threat model and can be used independently."
      />

      {/* Shielded Vault */}
      <div>
        <SectionTitle>Shielded Vault: OTS Protocol Vault</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Shielded Vault shields SPL tokens in a program-derived account. Withdrawals require a valid one-time signature derived from your vault code. Even if an attacker holds your full private key, they cannot withdraw without also knowing the vault code and the correct chain depth.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {[
            { label: "Mechanism", value: "PBKDF2 hash chain, each withdrawal consumes one pre-image" },
            { label: "Second factor", value: "Vault code: an 8-char secret known only to you, never stored" },
            { label: "Chain depth", value: "Set at shield time (e.g. 32), decrements per withdrawal" },
            { label: "Refill", value: "Add more depth at any time by proving ownership of current tip" },
          ].map((row) => (
            <div key={row.label} className="border border-border bg-card p-4">
              <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-1">{row.label}</div>
              <div className="text-sm text-foreground">{row.value}</div>
            </div>
          ))}
        </div>
        <div className="border border-border bg-card p-5">
          <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-3">To drain a Shielded Vault, an attacker needs all three:</div>
          <div className="flex flex-wrap gap-3">
            <span className="font-['JetBrains_Mono'] text-sm border border-border px-3 py-1.5 text-foreground">private key</span>
            <span className="font-['JetBrains_Mono'] text-sm text-muted-foreground self-center">+</span>
            <span className="font-['JetBrains_Mono'] text-sm border border-primary px-3 py-1.5 text-primary">vault code</span>
            <span className="font-['JetBrains_Mono'] text-sm text-muted-foreground self-center">+</span>
            <span className="font-['JetBrains_Mono'] text-sm border border-border px-3 py-1.5 text-foreground">correct chain depth</span>
          </div>
        </div>
      </div>

      {/* StealthSend */}
      <div>
        <SectionTitle>StealthSend: ZK Privacy Transfer</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-6">
          StealthSend uses a commitment/nullifier scheme to completely sever the link between a depositor and a withdrawer. Deposits add a Pedersen commitment to a shared pool. Withdrawals consume the commitment using a Groth16 ZK-SNARK proof generated entirely in-browser. No on-chain record connects the two operations.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {[
            { label: "Proof system", value: "Groth16 (Circom circuit, snarkjs in-browser)" },
            { label: "Deposit", value: "Creates a Pedersen commitment in the pool Merkle tree" },
            { label: "Withdrawal", value: "Consumes commitment via ZK proof, marks nullifier as used" },
            { label: "Relay", value: "SignitoRelay pays gas so the withdrawal wallet needs zero SOL" },
          ].map((row) => (
            <div key={row.label} className="border border-border bg-card p-4">
              <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-1">{row.label}</div>
              <div className="text-sm text-foreground">{row.value}</div>
            </div>
          ))}
        </div>
        <div className="border border-border bg-card p-5">
          <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-3">Privacy properties</div>
          <ul className="flex flex-col gap-2">
            {[
              "On-chain: only the commitment hash is visible at deposit time",
              "On-chain: only the nullifier hash is visible at withdrawal time",
              "No mathematical link is exposed between the two",
              "The withdrawal wallet can be completely fresh with no SOL balance",
            ].map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="text-green-600 dark:text-green-500 shrink-0 font-['JetBrains_Mono'] text-xs mt-0.5">OK</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* AirSign */}
      <div>
        <SectionTitle>AirSign: Offline Voucher Signing</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-6">
          AirSign enables offline-first token transfers using Ed25519 signatures. The sender converts shielded tokens to voucher form, encodes them as a QR code, and shares the code through any channel. The recipient scans and claims on-chain at any time. The sender does not need to be online during the claim.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-border bg-card p-5">
            <div className="text-xs font-['JetBrains_Mono'] text-primary uppercase tracking-widest mb-3">Sender</div>
            <ol className="flex flex-col gap-2 text-sm text-muted-foreground">
              {["Convert sTokens to aTokens (OTS verification)", "Set expiry (1 to 168 hours)", "Generate QR voucher", "Share via any channel", "Revoke anytime before claim"].map((s, i) => (
                <li key={i} className="flex gap-2"><span className="text-primary font-['JetBrains_Mono'] shrink-0">{i+1}.</span>{s}</li>
              ))}
            </ol>
          </div>
          <div className="border border-border bg-card p-5">
            <div className="text-xs font-['JetBrains_Mono'] text-primary uppercase tracking-widest mb-3">Recipient</div>
            <ol className="flex flex-col gap-2 text-sm text-muted-foreground">
              {["Scan QR code in the Signito app", "Connect wallet", "Click Claim", "Program verifies Ed25519 signature", "Tokens transferred to wallet"].map((s, i) => (
                <li key={i} className="flex gap-2"><span className="text-primary font-['JetBrains_Mono'] shrink-0">{i+1}.</span>{s}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <NextPage href="/overview/security" label="Security Model" description="How Signito separates privacy from security" />
    </div>
  );
}
