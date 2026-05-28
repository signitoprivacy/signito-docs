import { PageHeader, SectionTitle, EndpointBlock, NextPage } from "@/components/DocComponents";

export default function StealthApiPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader breadcrumb="API Reference" title="StealthSend" subtitle="Endpoints for StealthSend pending commitments and AirSign voucher preparation." />
      <div>
        <SectionTitle>Endpoints</SectionTitle>
        <EndpointBlock
          method="GET"
          path="/api/stealth-pending/:wallet"
          description="List pending StealthSend commitments associated with a wallet. Useful for tracking deposits that have not yet been withdrawn."
          response={`{
  "pending": [
    {
      "id": 1,
      "commitment": "0xabc...",
      "amount": 1.0,
      "token": "SOL",
      "createdAt": "2026-05-13T00:00:00.000Z"
    }
  ]
}`}
        />
        <EndpointBlock
          method="GET"
          path="/api/airsign/balances/:wallet"
          description="List prepared aToken balances for a wallet. aTokens are sTokens that have been converted to AirSign voucher form via OTS verification."
          response={`{
  "balances": [
    {
      "aToken": "aSOL",
      "amount": 1.0,
      "nonce": "rand32hex...",
      "expiresAt": "2026-05-14T00:00:00.000Z"
    }
  ]
}`}
        />
        <EndpointBlock
          method="POST"
          path="/api/airsign/prepare"
          description="Convert sToken to aToken for AirSign voucher creation. Consumes one OTS depth level via pre-image verification. Returns the new chain depth after the operation."
          request={`{
  "wallet": "Ds2ssQxK...",
  "token": "SOL",
  "amount": 1.0,
  "preimage": "64charhex...",
  "expiryHours": 24
}`}
          response={`{
  "aToken": "aSOL",
  "amount": 1.0,
  "nonce": "rand32hex...",
  "expiresAt": "2026-05-14T00:00:00.000Z",
  "newChainDepth": 31
}`}
          notes="The preimage is verified the same way as /api/vault/unshield: SHA-256(preimage) must equal the stored OTS tip. Each preimage is valid once."
        />
      </div>
      <NextPage href="/faq" label="FAQ" description="Common questions about the protocol, vault code, and relay" />
    </div>
  );
}
