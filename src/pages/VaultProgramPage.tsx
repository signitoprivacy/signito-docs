import { PageHeader, SectionTitle, CodeBlock, NextPage } from "@/components/DocComponents";

function Row({ cols }: { cols: string[] }) {
  return (
    <div className="grid grid-cols-3 text-xs border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
      {cols.map((c, i) => (
        <div key={i} className={`px-4 py-3 ${i < cols.length - 1 ? "border-r border-border" : ""} ${i === 0 ? "font-['JetBrains_Mono'] text-primary" : "text-muted-foreground"}`}>{c}</div>
      ))}
    </div>
  );
}

export default function VaultProgramPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Programs"
        title="signito_vault"
        subtitle="Manages Shielded Vault PDAs for SPL token deposits and withdrawals. Every withdrawal requires a valid OTS pre-image verified against a stored SHA-256 chain tip."
      />

      <div>
        <SectionTitle>Instructions</SectionTitle>
        <div className="border border-border overflow-hidden">
          <div className="grid grid-cols-3 text-xs border-b border-border bg-muted">
            <div className="px-4 py-2 text-muted-foreground border-r border-border font-['JetBrains_Mono'] uppercase tracking-wider">Instruction</div>
            <div className="px-4 py-2 text-muted-foreground border-r border-border font-['JetBrains_Mono'] uppercase tracking-wider">Arguments</div>
            <div className="px-4 py-2 text-muted-foreground font-['JetBrains_Mono'] uppercase tracking-wider">Description</div>
          </div>
          <Row cols={["deposit", "amount: u64, chain_depth: u32, tip: [u8;32]", "Shield tokens into vault PDA. Initializes the OTS chain with the provided tip hash and depth."]} />
          <Row cols={["withdraw", "amount: u64, preimage: [u8;32]", "Unshield tokens. Verifies SHA-256(preimage) == stored tip, then advances the chain by one."]} />
          <Row cols={["transfer_commit", "commitment: [u8;32]", "Commit a ZK transfer intent. Links vault and StealthSend pool operations."]} />
          <Row cols={["transfer_reveal", "nullifier: [u8;32], proof: Vec<u8>", "Reveal and finalize a committed transfer with a Groth16 proof."]} />
          <Row cols={["refill_chain", "new_tip: [u8;32], new_depth: u32", "Extend the OTS chain. Requires the current tip pre-image as ownership proof."]} />
        </div>
      </div>

      <div>
        <SectionTitle>Security Properties</SectionTitle>
        <div className="flex flex-col gap-2">
          {[
            { ok: true, text: "Funds move only when SHA-256(preimage) == stored tip. No pre-image, no withdrawal." },
            { ok: true, text: "Chain depth decrements on each withdrawal. Each pre-image is valid exactly once: replay attacks are impossible." },
            { ok: true, text: "The vault code is never stored anywhere. Only the derived chain tip is committed on-chain." },
            { ok: true, text: "No admin key, no upgrade authority over user vault PDAs, no mechanism for the protocol to move funds." },
            { ok: true, text: "An attacker with a private key cannot construct a valid pre-image without the vault code." },
          ].map((p, i) => (
            <div key={i} className="flex items-start gap-3 text-sm text-muted-foreground border border-border bg-card px-4 py-3">
              <span className="text-green-600 dark:text-green-500 font-['JetBrains_Mono'] text-xs shrink-0 mt-0.5">OK</span>
              {p.text}
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>OTS Hash Chain</SectionTitle>
        <CodeBlock>{`// Vault code to hash chain (client-side only, never transmitted):
chain[0]  = vault_code                    // raw secret, never leaves browser
chain[i]  = SHA-256(chain[i-1])

// Shield with depth 32:
stored_tip = chain[32]                    // this is sent to server + on-chain

// Withdraw at depth N:
pre_image = chain[N - 1]
assert SHA-256(pre_image) == stored_tip   // server checks this
stored_tip = pre_image                    // chain advances by one
// chain[0] (vault code) is never revealed or transmitted`}</CodeBlock>
      </div>

      <div>
        <SectionTitle>Accounts</SectionTitle>
        <div className="border border-border overflow-hidden">
          <div className="grid grid-cols-3 text-xs border-b border-border bg-muted">
            <div className="px-4 py-2 text-muted-foreground border-r border-border font-['JetBrains_Mono'] uppercase tracking-wider">Account</div>
            <div className="px-4 py-2 text-muted-foreground border-r border-border font-['JetBrains_Mono'] uppercase tracking-wider">Seeds</div>
            <div className="px-4 py-2 text-muted-foreground font-['JetBrains_Mono'] uppercase tracking-wider">Description</div>
          </div>
          <Row cols={["VaultPDA", `["vault", wallet_pubkey]`, "Holds shielded SPL tokens. One per wallet."]} />
          <Row cols={["VaultState", `["vault_state", wallet_pubkey]`, "Stores the current OTS tip hash and chain depth."]} />
          <Row cols={["UserState", `["user_state", stoken_ata]`, "Per-user state derived from sToken ATA for privacy."]} />
        </div>
      </div>

      <NextPage href="/programs/zk" label="signito_zk" description="ZK privacy pool program: shield, unshield, private_send" />
    </div>
  );
}
