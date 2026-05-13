import { motion } from "framer-motion";

const ENDPOINTS = [
  {
    method: "GET",
    path: "/api/healthz",
    description: "Health check",
    response: `{ "status": "ok" }`
  },
  {
    method: "GET",
    path: "/api/status",
    description: "Server-side status check for Solana RPC and Helius API",
    response: `{ "checks": [{ "name": "Solana RPC", "status": "ok", "latency": 42, "detail": null }], "timestamp": "..." }`
  },
  {
    method: "POST",
    path: "/api/rpc/mainnet",
    description: "Solana Mainnet RPC proxy. Keeps the Helius API key server-side.",
    request: `{ "jsonrpc": "2.0", "id": 1, "method": "getHealth" }`,
    response: `{ "jsonrpc": "2.0", "result": "ok", "id": 1 }`
  },
  {
    method: "GET",
    path: "/api/portfolio/:wallet",
    description: "Token balances for a wallet address via Helius DAS API",
    response: `{ "wallet": "...", "solBalance": 1.5, "tokens": [{ "symbol": "USDC", "uiAmount": 100 }] }`
  },
  {
    method: "GET",
    path: "/api/transactions/:wallet",
    description: "Transaction history for a wallet",
    response: `{ "wallet": "...", "transactions": [...] }`
  },
  {
    method: "GET",
    path: "/api/relay/info",
    description: "SignitoRelay fee payer info: public key, balance, allowed programs, rate limit",
    response: `{ "feePayer": "E6SR12...", "ready": true, "balanceSol": 0.5, "allowedPrograms": [...] }`
  },
  {
    method: "POST",
    path: "/api/relay",
    description: "Gasless broadcast: co-signs as fee payer and submits to Mainnet. Rate-limited to 10 TX/hr per wallet.",
    request: `{ "transaction": "base64EncodedVersionedTx", "wallet": "optionalSenderAddress" }`,
    response: `{ "signature": "5hk...", "gasless": true, "rlRemaining": 9 }`
  },
  {
    method: "GET",
    path: "/api/vault/:wallet",
    description: "Fetch SafeVault record from database: chain depth, OTS tip",
    response: `{ "vault": { "wallet": "...", "chainDepth": 31, "lastOts": "abc123...", "createdAt": "..." } }`
  },
  {
    method: "POST",
    path: "/api/vault/create",
    description: "Register a new vault with an OTS Protocol hash chain. The raw vault code never leaves the client.",
    request: `{ "wallet": "...", "codeHash": "sha256hex...", "chainDepth": 32 }`,
    response: `{ "vault": { "wallet": "...", "chainDepth": 32, "lastOts": "...", "createdAt": "..." } }`
  },
  {
    method: "POST",
    path: "/api/vault/unshield",
    description: "OTS-verified unshield. Client derives the pre-image locally; server verifies SHA-256(preimage) equals the stored tip.",
    request: `{ "wallet": "...", "amount": 1.0, "destination": "...", "preimage": "64charhex" }`,
    response: `{ "success": true, "newChainDepth": 30, "txSig": null }`
  },
  {
    method: "GET",
    path: "/api/airsign/balances/:wallet",
    description: "List prepared aToken balances (airTokens ready to be signed into vouchers)",
    response: `{ "balances": [{ "aToken": "aSOL", "amount": 1.0, "nonce": "...", "expiresAt": "..." }] }`
  },
  {
    method: "POST",
    path: "/api/airsign/prepare",
    description: "Convert sToken to aToken via OTS verification. Consumes one OTS depth level.",
    request: `{ "wallet": "...", "token": "SOL", "amount": 1.0, "preimage": "64charhex", "expiryHours": 24 }`,
    response: `{ "aToken": "aSOL", "amount": 1.0, "nonce": "...", "expiresAt": "...", "newChainDepth": 31 }`
  },
  {
    method: "GET",
    path: "/api/stealth-pending/:wallet",
    description: "List pending StealthSend commitments for a wallet",
    response: `{ "pending": [{ "id": 1, "commitment": "0x...", "amount": 1.0, "token": "SOL", "createdAt": "..." }] }`
  }
];

export default function ApiReferencePage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-8"
    >
      <div>
        <div className="text-primary font-mono text-sm mb-4">REST API</div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-6">API Reference</h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          Interact with the Signito backend services and indexers. All endpoints are under <code className="font-mono text-sm bg-muted px-1">/api</code>.
        </p>
      </div>

      <div className="space-y-8 mt-4">
        {ENDPOINTS.map((endpoint, i) => (
          <div key={i} className="border border-border bg-card overflow-hidden">
            <div className="border-b border-border bg-background px-4 py-3 flex items-center gap-3">
              <span className={`px-2 py-0.5 rounded-sm text-[10px] uppercase font-mono font-bold ${
                endpoint.method === "GET"
                  ? "bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/20"
                  : "bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/20"
              }`}>
                {endpoint.method}
              </span>
              <span className="font-mono text-sm">{endpoint.path}</span>
            </div>

            <div className="p-6">
              <p className="text-muted-foreground mb-4">{endpoint.description}</p>

              {endpoint.request && (
                <div className="mb-4">
                  <div className="text-xs font-mono text-muted-foreground mb-2 uppercase">Request Body</div>
                  <pre className="bg-background border border-border p-4 font-mono text-sm text-foreground overflow-x-auto">
                    {endpoint.request}
                  </pre>
                </div>
              )}

              {endpoint.response && (
                <div>
                  <div className="text-xs font-mono text-muted-foreground mb-2 uppercase">Example Response</div>
                  <pre className="bg-background border border-border p-4 font-mono text-sm text-foreground overflow-x-auto">
                    {endpoint.response}
                  </pre>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
