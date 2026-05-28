import { PageHeader, SectionTitle, EndpointBlock, NextPage } from "@/components/DocComponents";

export default function PortfolioApiPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader breadcrumb="API Reference" title="Portfolio" subtitle="Fetch token balances and transaction history for any Solana wallet address via the Helius DAS API." />
      <div>
        <SectionTitle>Endpoints</SectionTitle>
        <EndpointBlock
          method="GET"
          path="/api/portfolio/:wallet"
          description="Fetch token balances for a wallet address. Returns native SOL balance plus all SPL token accounts including sToken receipts."
          response={`{
  "wallet": "Ds2ssQxK...",
  "solBalance": 1.5,
  "tokens": [
    { "symbol": "USDC",  "mint": "EPjFWdd5...", "uiAmount": 100.0, "decimals": 6 },
    { "symbol": "sSOL",  "mint": "GZPg9xgg...", "uiAmount": 0.5,   "decimals": 9 }
  ]
}`}
        />
        <EndpointBlock
          method="GET"
          path="/api/transactions/:wallet"
          description="Fetch recent transaction history for a wallet. Returns Helius-parsed transaction records with type classification and status."
          response={`{
  "wallet": "Ds2ssQxK...",
  "transactions": [
    {
      "signature": "5hk...",
      "type": "TRANSFER",
      "timestamp": 1715000000,
      "status": "success"
    }
  ]
}`}
        />
      </div>
      <NextPage href="/api-reference/relay" label="Relay" description="Gasless transaction broadcasting via SignitoRelay" />
    </div>
  );
}
