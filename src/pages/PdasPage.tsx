import { PageHeader, SectionTitle, NextPage } from "@/components/DocComponents";

export default function PdasPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Programs"
        title="PDAs and Accounts"
        subtitle="All user funds in Signito are held in program-derived accounts. No private key controls them directly. Only valid cryptographic proofs or signature chains can authorize movement."
      />

      <div>
        <SectionTitle>Account Reference</SectionTitle>
        <div className="border border-border overflow-hidden">
          <div className="grid grid-cols-4 text-xs border-b border-border bg-muted">
            <div className="px-4 py-2 text-muted-foreground border-r border-border font-['JetBrains_Mono'] uppercase tracking-wider">Account</div>
            <div className="px-4 py-2 text-muted-foreground border-r border-border font-['JetBrains_Mono'] uppercase tracking-wider">Program</div>
            <div className="px-4 py-2 text-muted-foreground border-r border-border font-['JetBrains_Mono'] uppercase tracking-wider">Seeds</div>
            <div className="px-4 py-2 text-muted-foreground font-['JetBrains_Mono'] uppercase tracking-wider">Purpose</div>
          </div>
          {[
            ["VaultPDA", "signito_vault", `["vault", wallet_pubkey]`, "Holds shielded SPL tokens. One per wallet address."],
            ["VaultState", "signito_vault", `["vault_state", wallet_pubkey]`, "Stores the current OTS tip hash and chain depth."],
            ["UserState", "signito_vault", `["user_state", stoken_ata]`, "Per-user state. Derived from sToken ATA, not wallet pubkey, for privacy."],
            ["PoolPDA", "signito_zk", `["pool"]`, "Shared ZK pool holding all StealthSend deposits. One for the whole protocol."],
            ["CommitmentPDA", "signito_zk", `["commitment", commitment_hash]`, "Created on each deposit. Stores the Pedersen commitment."],
            ["NullifierPDA", "signito_zk", `["nullifier", nullifier_hash]`, "Created on each withdrawal. Proves the commitment was consumed."],
            ["ATokenRecord", "signito_token", `["atoken", nonce]`, "Records AirSign voucher state: nonce, expiry, claimed/revoked."],
          ].map(([acc, prog, seeds, desc]) => (
            <div key={acc} className="grid grid-cols-4 text-xs border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
              <div className="px-4 py-3 border-r border-border font-['JetBrains_Mono'] text-primary">{acc}</div>
              <div className="px-4 py-3 border-r border-border font-['JetBrains_Mono'] text-muted-foreground">{prog}</div>
              <div className="px-4 py-3 border-r border-border font-['JetBrains_Mono'] text-muted-foreground break-all">{seeds}</div>
              <div className="px-4 py-3 text-muted-foreground">{desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Privacy Note: UserState PDA</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-4">
          UserState PDA seeds are derived from the sToken associated token account (ATA), not the wallet public key. This design decision means:
        </p>
        <div className="flex flex-col gap-3">
          {[
            "An observer who knows a wallet address cannot trivially derive the UserState PDA by inspecting seeds.",
            "To link a wallet to a UserState, the observer must first know the sToken ATA, which requires knowing the specific sToken mint address used.",
            "This adds one layer of indirection between the wallet identity and the vault state, reducing information leakage from on-chain analysis.",
          ].map((p, i) => (
            <div key={i} className="flex items-start gap-3 text-sm text-muted-foreground border border-border bg-card px-4 py-3">
              <span className="text-primary font-['JetBrains_Mono'] text-xs shrink-0 mt-0.5">{String(i+1).padStart(2,"0")}</span>
              {p}
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Non-Custodial Guarantee</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Every PDA in the Signito protocol is owned exclusively by its respective program. No externally-owned account can sign on behalf of a PDA. The Signito team has no admin key or upgrade authority that could touch user funds. To move funds, an actor must produce the specific cryptographic proof required by the program instruction.
        </p>
        <div className="border border-border bg-card p-5 font-['JetBrains_Mono'] text-xs">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-muted-foreground uppercase tracking-widest mb-2">To withdraw from VaultPDA</div>
              <div className="flex flex-col gap-1">
                <span className="text-foreground">private key (wallet sig)</span>
                <span className="text-primary">+ vault code (OTS pre-image)</span>
                <span className="text-foreground">+ correct chain depth</span>
              </div>
            </div>
            <div>
              <div className="text-muted-foreground uppercase tracking-widest mb-2">To withdraw from PoolPDA</div>
              <div className="flex flex-col gap-1">
                <span className="text-foreground">secret note (Groth16 proof)</span>
                <span className="text-primary">+ valid Merkle path</span>
                <span className="text-foreground">+ unused nullifier</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <NextPage href="/api-reference" label="API Reference" description="REST endpoints for vault, relay, portfolio, and StealthSend" />
    </div>
  );
}
