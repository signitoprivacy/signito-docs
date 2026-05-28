import { PageHeader, NextPage } from "@/components/DocComponents";

const SECTIONS = [
  { href: "/api-reference/health", label: "Health and Status", desc: "Liveness, status probes, and cluster info", endpoints: ["GET /api/healthz", "GET /api/status", "GET /api/rpc/cluster"] },
  { href: "/api-reference/rpc", label: "RPC Proxy", desc: "Solana JSON-RPC proxy keeping the Helius key server-side", endpoints: ["POST /api/rpc/mainnet"] },
  { href: "/api-reference/portfolio", label: "Portfolio", desc: "Token balances and transaction history for a wallet", endpoints: ["GET /api/portfolio/:wallet", "GET /api/transactions/:wallet"] },
  { href: "/api-reference/relay", label: "Relay", desc: "Gasless transaction broadcasting via SignitoRelay", endpoints: ["GET /api/relay/info", "POST /api/relay"] },
  { href: "/api-reference/vault", label: "Vault", desc: "Shielded Vault registration, OTS verification, and unshield", endpoints: ["GET /api/vault/:wallet", "POST /api/vault/create", "POST /api/vault/unshield"] },
  { href: "/api-reference/stealth", label: "StealthSend", desc: "Pending commitments, AirSign balance, and voucher preparation", endpoints: ["GET /api/stealth-pending/:wallet", "GET /api/airsign/balances/:wallet", "POST /api/airsign/prepare"] },
];

export default function ApiReferencePage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="API Reference"
        title="REST API Overview"
        subtitle="All Signito backend services are exposed under /api. Click any section to see full endpoint documentation with request and response examples."
      />

      <div className="border border-border bg-card p-6">
        <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-4">Base URL</div>
        <div className="flex flex-col gap-3 text-sm font-['JetBrains_Mono']">
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground w-28 shrink-0">Production</span>
            <code className="text-primary">https://signito.org/api</code>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground w-28 shrink-0">Local dev</span>
            <code className="text-foreground">http://localhost:8080/api</code>
          </div>
        </div>
      </div>

      <div>
        <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-foreground border-b border-border pb-3 mb-6">Sections</h2>
        <div className="flex flex-col gap-3">
          {SECTIONS.map((sec) => (
            <a
              key={sec.href}
              href={sec.href}
              className="group border border-border bg-card p-5 hover:border-primary transition-colors"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="font-['Space_Grotesk'] font-bold text-foreground group-hover:text-primary transition-colors">
                  {sec.label}
                </div>
                <span className="text-muted-foreground group-hover:text-primary transition-colors shrink-0">→</span>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{sec.desc}</p>
              <div className="flex flex-wrap gap-2">
                {sec.endpoints.map((ep) => (
                  <code key={ep} className="font-['JetBrains_Mono'] text-xs border border-border px-2 py-0.5 text-muted-foreground">
                    {ep}
                  </code>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>

      <NextPage href="/api-reference/health" label="Health and Status" description="Liveness, status probes, and cluster endpoint" />
    </div>
  );
}
