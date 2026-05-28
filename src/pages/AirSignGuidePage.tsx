import { PageHeader, SectionTitle, Callout, StepCard, NextPage } from "@/components/DocComponents";

export default function AirSignGuidePage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Get Started"
        title="AirSign Guide"
        subtitle="Create offline Ed25519 vouchers and deliver them via QR code. The recipient claims on-chain when ready. No internet required at signing time."
      />

      <div>
        <SectionTitle>How it Works</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-5">
          AirSign converts shielded sTokens into aToken vouchers. Each voucher is an Ed25519 signature over a payload containing the token type, amount, a unique nonce, and an expiry timestamp. The recipient presents this signature to the Signito program, which verifies it on-chain and releases the tokens.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Signature scheme", value: "Ed25519, same as Solana's native signing" },
            { label: "Nonce", value: "Random 32 bytes, prevents replay attacks" },
            { label: "Expiry", value: "1 to 168 hours, set by sender at creation time" },
          ].map((row) => (
            <div key={row.label} className="border border-border bg-card p-4">
              <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-1">{row.label}</div>
              <div className="text-sm text-foreground">{row.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Sender: Create a Voucher</SectionTitle>
        <div className="flex flex-col gap-3 mb-5">
          {[
            { n: 1, title: "Go to AirSign in the app", body: "Navigate to the AirSign tab from the main dashboard." },
            { n: 2, title: "Convert sTokens to aTokens", body: "Select the token and amount. This triggers an OTS verification step (consumes one chain depth). Your shielded sTokens are converted to the aToken voucher form." },
            { n: 3, title: "Set expiry", body: "Choose how long the voucher should be valid, between 1 and 168 hours. After expiry, the voucher cannot be claimed." },
            { n: 4, title: "Generate QR code", body: "The app encodes the Ed25519-signed voucher payload as a QR code. This happens offline: no network request is needed." },
            { n: 5, title: "Share the QR code", body: "Send the QR code image through any channel: in-person, messaging app, email. The voucher data is safe to transmit. A valid on-chain claim is required to redeem it." },
          ].map((s) => (
            <StepCard key={s.n} n={s.n} title={s.title}>{s.body}</StepCard>
          ))}
        </div>
        <Callout type="info">
          AirSign conversion consumes one OTS depth level from your Shielded Vault chain. Make sure your chain has remaining depth before converting. Check your depth in the Shielded Vault tab.
        </Callout>
      </div>

      <div>
        <SectionTitle>Recipient: Claim a Voucher</SectionTitle>
        <div className="flex flex-col gap-3 mb-5">
          {[
            { n: 1, title: "Scan or paste the QR code", body: "Open Signito and navigate to AirSign Claim. Scan the QR code with your device camera or paste the voucher payload directly." },
            { n: 2, title: "Connect your wallet", body: "Connect the wallet where you want to receive the tokens." },
            { n: 3, title: "Click Claim", body: "Signito submits the claim transaction. The program verifies the Ed25519 signature against the sender's public key on-chain." },
            { n: 4, title: "Receive tokens", body: "Once verified, the tokens are transferred to your connected wallet. The nonce is marked as consumed and the voucher cannot be reused." },
          ].map((s) => (
            <StepCard key={s.n} n={s.n} title={s.title}>{s.body}</StepCard>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Revoke a Voucher</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-4">
          As the sender, you can cancel any unclaimed voucher before it is claimed or expired. Revocation marks the nonce as invalid on-chain, preventing future claims even if the recipient still has the QR code.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-border bg-card p-4">
            <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-2">Can revoke</div>
            <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
              <li className="flex gap-2"><span className="text-green-600 dark:text-green-500">OK</span>Voucher unclaimed and not expired</li>
              <li className="flex gap-2"><span className="text-green-600 dark:text-green-500">OK</span>You are the original sender</li>
            </ul>
          </div>
          <div className="border border-border bg-card p-4">
            <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-2">Cannot revoke</div>
            <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
              <li className="flex gap-2"><span className="text-red-500 dark:text-red-400">--</span>Voucher already claimed</li>
              <li className="flex gap-2"><span className="text-red-500 dark:text-red-400">--</span>Voucher already expired (auto-reverted)</li>
            </ul>
          </div>
        </div>
      </div>

      <NextPage href="/programs" label="On-Chain Programs" description="Explore the Signito program architecture and deployment details" />
    </div>
  );
}
