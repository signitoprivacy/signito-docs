import { PageHeader, SectionTitle, EndpointBlock, NextPage } from "@/components/DocComponents";

export default function HealthApiPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader breadcrumb="API Reference" title="Health and Status" subtitle="Liveness checks and server-side health probes for Solana RPC and Helius connectivity." />
      <div>
        <SectionTitle>Endpoints</SectionTitle>
        <EndpointBlock
          method="GET"
          path="/api/healthz"
          description="Liveness check. Returns immediately with no external calls. Use this to verify the API server process is alive."
          response={`{ "status": "ok" }`}
        />
        <EndpointBlock
          method="GET"
          path="/api/status"
          description="Detailed status check. Performs server-side probes for Solana RPC and Helius API connectivity. Returns latency for each check. Safe to poll periodically."
          response={`{
  "checks": [
    { "name": "Solana RPC", "status": "ok", "latency": 42, "detail": null },
    { "name": "Helius API", "status": "ok", "latency": 88, "detail": null }
  ],
  "timestamp": "2026-05-13T00:00:00.000Z"
}`}
        />
        <EndpointBlock
          method="GET"
          path="/api/rpc/cluster"
          description="Returns the cluster the relay is currently configured to broadcast to."
          response={`{ "cluster": "mainnet-beta" }`}
        />
      </div>
      <NextPage href="/api-reference/rpc" label="RPC Proxy" description="Solana JSON-RPC proxy" />
    </div>
  );
}
