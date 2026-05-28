import { PageHeader, SectionTitle, EndpointBlock, NextPage } from "@/components/DocComponents";

export default function RelayApiPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader breadcrumb="API Reference" title="Relay" subtitle="Gasless transaction broadcasting. SignitoRelay co-signs as fee payer, enabling wallets with zero SOL to submit transactions." />
      <div>
        <SectionTitle>Endpoints</SectionTitle>
        <EndpointBlock
          method="GET"
          path="/api/relay/info"
          description="Returns SignitoRelay metadata: fee payer public key, SOL balance, allowed program IDs, and rate limit configuration."
          response={`{
  "feePayer": "E6SR12...",
  "ready": true,
  "balanceSol": 0.5,
  "allowedPrograms": ["5gbaen...", "TokenkegQ..."],
  "rateLimitWindowHours": 1,
  "rateLimitMaxTx": 10
}`}
        />
        <EndpointBlock
          method="POST"
          path="/api/relay"
          description="Accepts a base64-encoded versioned transaction, co-signs as fee payer, and submits to the network. Rate-limited to 10 transactions per wallet per hour."
          request={`{
  "transaction": "base64EncodedVersionedTransaction...",
  "wallet": "Ds2ssQxK..."
}`}
          response={`{
  "signature": "5hk...",
  "gasless": true,
  "rlRemaining": 9
}`}
          notes="The relay only co-signs transactions invoking allowed Signito program IDs. Arbitrary transactions are rejected. The wallet field is optional but enables per-wallet rate limiting. The relay does not log IP addresses."
        />
      </div>
      <div className="border border-border bg-card p-5">
        <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-3">Rate limit headers</div>
        <div className="font-['JetBrains_Mono'] text-xs flex flex-col gap-2">
          {[
            { field: "rlRemaining", desc: "Transactions remaining in the current window" },
            { field: "rateLimitWindowHours", desc: "Duration of the rate limit window in hours" },
            { field: "rateLimitMaxTx", desc: "Maximum transactions per window" },
          ].map((r) => (
            <div key={r.field} className="flex gap-4">
              <code className="text-primary w-40 shrink-0">{r.field}</code>
              <span className="text-muted-foreground">{r.desc}</span>
            </div>
          ))}
        </div>
      </div>
      <NextPage href="/api-reference/vault" label="Vault" description="Shielded Vault registration and OTS-verified unshield" />
    </div>
  );
}
