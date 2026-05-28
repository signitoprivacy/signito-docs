import { PageHeader, SectionTitle, EndpointBlock, NextPage } from "@/components/DocComponents";

export default function RpcApiPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader breadcrumb="API Reference" title="RPC Proxy" subtitle="Proxies Solana JSON-RPC requests through the server, keeping the Helius API key out of the browser." />
      <div>
        <SectionTitle>Endpoints</SectionTitle>
        <EndpointBlock
          method="POST"
          path="/api/rpc/mainnet"
          description="Solana Mainnet RPC proxy. Forwards any standard JSON-RPC request to Helius and returns the response. The Helius API key is never exposed to the browser."
          request={`{ "jsonrpc": "2.0", "id": 1, "method": "getHealth" }`}
          response={`{ "jsonrpc": "2.0", "result": "ok", "id": 1 }`}
          notes="Supports all standard Solana JSON-RPC methods including getBalance, getAccountInfo, sendTransaction, simulateTransaction, and all DAS API methods. The Signito frontend routes all RPC calls through this proxy."
        />
      </div>
      <div className="border border-border bg-card p-5">
        <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-3">Why a proxy?</div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Exposing a Helius API key directly in frontend code would allow anyone to extract it from the bundle and use it against your rate limits or incur costs. All Solana RPC calls from the Signito frontend are routed through this endpoint so the key stays server-side.
        </p>
      </div>
      <NextPage href="/api-reference/portfolio" label="Portfolio" description="Token balances and transaction history" />
    </div>
  );
}
