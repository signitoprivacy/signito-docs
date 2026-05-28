import { PageHeader, NextPage } from "@/components/DocComponents";

export default function ProgramsPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Programs"
        title="On-Chain Programs"
        subtitle="Signito is composed of three Solana programs written in Anchor. All are deployed and operational."
      />

      {/* Deployment info */}
      <div className="border border-border bg-card p-6">
        <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-4">Deployment</div>
        <div className="flex flex-col gap-3 text-sm font-['JetBrains_Mono']">
          {[
            { label: "Program ID", value: "HyciDEYB9hXdmmLMexTHv2QYDaJmuZr1AF7sipBbVLLH", accent: true },
            { label: "Pool PDA", value: "2vtb8aKBF1LjMoKBY8ihtFLnB9wfcwSXNw6kTRSNgi6L", accent: true },
            { label: "sSOL Mint", value: "B6CmtJ8VUeWYwqK8jnEBQGZVweBqBtNxdKBG8n2p4yLw", accent: true },
            { label: "Network", value: "Solana Mainnet" },
          ].map((row) => (
            <div key={row.label} className="flex items-start gap-4">
              <span className="text-muted-foreground shrink-0 w-28">{row.label}</span>
              <code className={`text-xs break-all ${row.accent ? "text-primary" : "text-foreground"}`}>{row.value}</code>
            </div>
          ))}
        </div>
      </div>

      {/* Program cards */}
      <div>
        <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-foreground border-b border-border pb-3 mb-6">Programs</h2>
        <div className="flex flex-col gap-4">
          {[
            {
              href: "/programs/vault",
              name: "signito_vault",
              tag: "OTS Protocol",
              desc: "Manages Shielded Vault PDAs for SPL token deposits and withdrawals. Each withdrawal requires a valid OTS pre-image verified against a SHA-256 chain tip.",
              instructions: ["deposit", "withdraw", "transfer_commit", "transfer_reveal", "refill_chain"],
            },
            {
              href: "/programs/zk",
              name: "signito_zk",
              tag: "ZK Privacy Pool",
              desc: "Manages the StealthSend pool. Accepts Pedersen commitments on deposit, verifies Groth16 proofs on withdrawal, and records nullifier hashes to prevent double-spend.",
              instructions: ["shield", "unshield", "private_send"],
            },
            {
              href: "/programs/token",
              name: "signito_token",
              tag: "SPL Token-2022",
              desc: "Mints non-transferable sToken and aToken receipts using the SPL Token-2022 NonTransferable extension. sTokens represent shielded balances.",
              instructions: ["mint_stoken", "burn_stoken", "mint_atoken", "burn_atoken"],
            },
          ].map((prog) => (
            <a
              key={prog.href}
              href={prog.href}
              className="group border border-border bg-card p-6 hover:border-primary transition-colors"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <code className="font-['JetBrains_Mono'] text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {prog.name}
                  </code>
                  <span className="ml-3 text-xs font-['JetBrains_Mono'] text-muted-foreground">{prog.tag}</span>
                </div>
                <span className="text-xs font-['JetBrains_Mono'] border border-primary text-primary px-2 py-0.5 shrink-0">DEPLOYED</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{prog.desc}</p>
              <div className="flex flex-wrap gap-2">
                {prog.instructions.map((ins) => (
                  <code key={ins} className="font-['JetBrains_Mono'] text-xs border border-border px-2 py-0.5 text-muted-foreground">
                    {ins}
                  </code>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>

      <NextPage href="/programs/vault" label="signito_vault" description="Instructions, accounts, and security properties of the OTS vault program" />
    </div>
  );
}
