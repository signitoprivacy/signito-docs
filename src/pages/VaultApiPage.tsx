import { PageHeader, SectionTitle, EndpointBlock, NextPage } from "@/components/DocComponents";

export default function VaultApiPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader breadcrumb="API Reference" title="Vault" subtitle="Shielded Vault registration, OTS chain tip management, and vault code-verified unshield operations." />
      <div>
        <SectionTitle>Endpoints</SectionTitle>
        <EndpointBlock
          method="GET"
          path="/api/vault/:wallet"
          description="Fetch the Shielded Vault record for a wallet. Returns the current OTS chain depth and the stored tip hash."
          response={`{
  "vault": {
    "wallet": "Ds2ssQxK...",
    "chainDepth": 31,
    "lastOts": "abc123def...",
    "createdAt": "2026-05-01T00:00:00.000Z"
  }
}`}
        />
        <EndpointBlock
          method="POST"
          path="/api/vault/create"
          description="Register a new vault. The client derives the full OTS chain from the vault code and sends only the tip hash and depth. The raw vault code never leaves the browser."
          request={`{
  "wallet": "Ds2ssQxK...",
  "codeHash": "sha256hex64chars...",
  "chainDepth": 32
}`}
          response={`{
  "vault": {
    "wallet": "Ds2ssQxK...",
    "chainDepth": 32,
    "lastOts": "sha256hex...",
    "createdAt": "2026-05-13T00:00:00.000Z"
  }
}`}
          notes="codeHash must be SHA-256(chain[chainDepth]). The server stores this as the initial OTS tip. The vault code (chain[0]) is never transmitted."
        />
        <EndpointBlock
          method="POST"
          path="/api/vault/unshield"
          description="OTS-verified unshield. The client derives the pre-image for the current chain depth locally. The server verifies SHA-256(preimage) equals the stored tip, then advances the chain and submits the unshield transaction."
          request={`{
  "wallet": "Ds2ssQxK...",
  "amount": 1.0,
  "destination": "9xyZ...",
  "preimage": "64charhexpreimage..."
}`}
          response={`{
  "success": true,
  "newChainDepth": 30,
  "txSig": "5hk..."
}`}
          notes="If SHA-256(preimage) does not match the stored tip, the request is rejected and no chain state changes. Each preimage is valid exactly once: replay attacks are cryptographically impossible."
        />
      </div>
      <NextPage href="/api-reference/stealth" label="StealthSend" description="Pending commitments, AirSign balances, and voucher preparation" />
    </div>
  );
}
