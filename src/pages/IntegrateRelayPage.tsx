import { PageHeader, SectionTitle, SubTitle, CodeBlock, Callout, StepCard, EndpointBlock, NextPage } from "@/components/DocComponents";

export default function IntegrateRelayPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Integrate"
        title="Relay API"
        subtitle="The Signito relay completes the second half of a StealthSend. It receives the recipient address off-chain and sends SOL from the pool with no traceable on-chain link to the sender."
      />

      <Callout type="info">
        The relay deducts a 0.15% protocol fee from each processed payout before the recipient receives the funds. This is automatic. You do not need to calculate or forward fees in your app.
      </Callout>

      <div>
        <SectionTitle>Why two transactions?</SectionTitle>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          A standard on-chain transfer always links the sender and recipient: both addresses appear in the same transaction. To break this link, Signito splits the transfer into two separate transactions with no shared on-chain accounts:
        </p>
        <div className="flex flex-col gap-3">
          {[
            {
              label: "TX1: burn_and_queue",
              body: "The sender burns their sSOL on-chain. The SOL stays in the pool. No recipient address appears anywhere in this transaction.",
            },
            {
              label: "TX2: process_queue (relay only)",
              body: "The Signito relay receives the recipient address off-chain (via your API call), then sends SOL from the pool to the recipient in a separate transaction. No account from TX1 appears in TX2.",
            },
          ].map((item) => (
            <div key={item.label} className="border border-border bg-card p-4 flex gap-4">
              <code className="font-['JetBrains_Mono'] text-xs text-primary shrink-0 mt-0.5">{item.label}</code>
              <p className="text-muted-foreground text-xs leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Full StealthSend flow</SectionTitle>
        <div className="flex flex-col gap-3">
          <StepCard n={1} title="Generate a fresh ephemeral wallet">
            Create a new throwaway Keypair. This wallet signs TX1. It has no history and no connection to the sender's main wallet. The Signito relay pre-funds this wallet with a small amount of SOL for the TX1 transaction fee.
          </StepCard>
          <StepCard n={2} title="Request gas funding from the relay">
            Call <code className="font-['JetBrains_Mono'] text-xs bg-muted px-1">POST /api/relay/fund</code> with the ephemeral wallet public key. The relay sends a small SOL amount to cover the TX1 fee. Wait for confirmation before proceeding.
          </StepCard>
          <StepCard n={3} title="Submit burn_and_queue on-chain">
            Sign and send the <code className="font-['JetBrains_Mono'] text-xs bg-muted px-1">burn_and_queue</code> instruction using the ephemeral wallet. This burns the user's sSOL and records the event on-chain. No recipient is included.
          </StepCard>
          <StepCard n={4} title="Call the relay API with the recipient">
            After TX1 confirms, POST the recipient address and the TX1 signature to <code className="font-['JetBrains_Mono'] text-xs bg-muted px-1">POST /api/relay/send</code>. The relay verifies TX1 and schedules the payout.
          </StepCard>
          <StepCard n={5} title="Relay processes the payout">
            The relay calls <code className="font-['JetBrains_Mono'] text-xs bg-muted px-1">process_queue</code> on-chain. SOL moves from the shared pool to the recipient. The 0.15% fee is deducted automatically. The recipient receives the net amount.
          </StepCard>
        </div>
      </div>

      <div>
        <SectionTitle>Relay API endpoints</SectionTitle>

        <EndpointBlock
          method="POST"
          path="/api/relay/fund"
          description="Request a small SOL prefund for an ephemeral wallet. The relay sends enough to cover one TX1 transaction fee. Call this before submitting burn_and_queue."
          request={`{
  "freshWallet": "string"  // the ephemeral wallet public key (base58)
}`}
          response={`{
  "signature": "string",   // the funding transaction signature
  "amount":    number      // lamports sent
}`}
        />

        <EndpointBlock
          method="POST"
          path="/api/relay/send"
          description="Submit the recipient address after TX1 confirms. The relay verifies the burn_and_queue transaction and schedules a payout. The 0.15% fee is deducted from the payout before the recipient receives funds."
          request={`{
  "burnTxSignature": "string",  // signature of the confirmed burn_and_queue TX
  "recipient":       "string",  // recipient wallet address (base58)
  "amount":          number     // lamports burned (before fee deduction)
}`}
          response={`{
  "payoutSignature": "string",  // signature of the process_queue TX
  "netAmount":       number,    // lamports received by recipient (after 0.15% fee)
  "fee":             number     // lamports taken as protocol fee
}`}
        />
      </div>

      <div>
        <SectionTitle>Example: full StealthSend in TypeScript</SectionTitle>
        <CodeBlock>{`import { Connection, Keypair, PublicKey } from "@solana/web3.js";
import { AnchorProvider, Program, BN } from "@coral-xyz/anchor";

const RELAY_BASE = "https://signito.org/api/relay";

async function stealthSend(
  program:        Program,
  userWallet:     any,        // sender's wallet adapter
  amountLamports: number,     // amount to send
  recipient:      string,     // recipient address (base58)
  otsPreimage:    Uint8Array  // OTS pre-image for this withdrawal step
) {
  // Step 1: Generate ephemeral wallet
  const freshWallet = Keypair.generate();

  // Step 2: Fund the ephemeral wallet
  const fundRes = await fetch(RELAY_BASE + "/fund", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ freshWallet: freshWallet.publicKey.toBase58() }),
  });
  const { signature: fundSig } = await fundRes.json();

  // Wait for funding to confirm
  await program.provider.connection.confirmTransaction(fundSig, "confirmed");

  // Step 3: Submit burn_and_queue using the ephemeral wallet
  const freshProvider = new AnchorProvider(
    program.provider.connection,
    {
      publicKey: freshWallet.publicKey,
      signTransaction: async (tx) => { tx.sign(freshWallet); return tx; },
      signAllTransactions: async (txs) => { txs.forEach(tx => tx.sign(freshWallet)); return txs; },
    },
    { commitment: "confirmed" }
  );

  const burnTx = await program.methods
    .burnAndQueue({
      amount:     new BN(amountLamports),
      otsPreimage: Array.from(otsPreimage),
    })
    .accounts({ freshWallet: freshWallet.publicKey })
    .rpc();

  await program.provider.connection.confirmTransaction(burnTx, "confirmed");

  // Step 4: Submit recipient to relay
  const sendRes = await fetch(RELAY_BASE + "/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      burnTxSignature: burnTx,
      recipient,
      amount: amountLamports,
    }),
  });
  const result = await sendRes.json();

  console.log("Payout TX:", result.payoutSignature);
  console.log("Net amount:", result.netAmount, "lamports");
  console.log("Fee:",        result.fee,       "lamports");
  return result;
}`}</CodeBlock>
      </div>

      <div>
        <SectionTitle>Fee details</SectionTitle>
        <div className="border border-border overflow-hidden">
          {[
            ["Fee rate",       "0.15% of the transferred amount"],
            ["Fee deduction",  "Applied by the relay before process_queue is called"],
            ["Who receives",   "The Signito protocol treasury"],
            ["Minimum fee",    "No minimum. 0.15% of any amount, including small amounts"],
            ["Your cut",       "No fee sharing in the current protocol version"],
          ].map(([k, v], i) => (
            <div key={k} className={`flex gap-4 px-5 py-3 text-sm ${i < 4 ? "border-b border-border" : ""}`}>
              <span className="text-muted-foreground font-['JetBrains_Mono'] text-xs shrink-0 w-28">{k}</span>
              <span className="text-foreground text-xs">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <Callout type="tip">
        The relay URL is the same as the Signito API base: <code className="font-['JetBrains_Mono'] text-xs">https://signito.org/api/relay</code>. During development you can use the local proxy at <code className="font-['JetBrains_Mono'] text-xs">http://localhost:80/api/relay</code>.
      </Callout>

      <NextPage href="/integrate/cpi" label="CPI Integration" description="Call Signito instructions from your own Solana program using Anchor CPI" />
    </div>
  );
}
