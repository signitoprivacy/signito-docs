import { PageHeader, SectionTitle, SubTitle, Callout, CodeBlock, NextPage } from "@/components/DocComponents";

const PROGRAM_ID = "HyciDEYB9hXdmmLMexTHv2QYDaJmuZr1AF7sipBbVLLH";
const POOL_PDA   = "2vtb8aKBF1LjMoKBY8ihtFLnB9wfcwSXNw6kTRSNgi6L";
const SSOL_MINT  = "B6CmtJ8VUeWYwqK8jnEBQGZVweBqBtNxdKBG8n2p4yLw";

export default function IntegratePage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Integrate"
        title="Integrate Signito"
        subtitle="Add privacy and shielded transactions to your app using the Signito program and relay. No deployment needed. No infrastructure to run."
      />

      <Callout type="info">
        Every transaction processed through Signito carries a 0.15% protocol fee. The fee is deducted automatically by the relay before the recipient receives funds. You do not need to implement fee logic yourself.
      </Callout>

      <div>
        <SectionTitle>How integration works</SectionTitle>
        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
          Signito is a single on-chain program deployed on Solana Mainnet. Your app calls that program directly to shield SOL, trigger private sends, or issue AirSign vouchers. All apps share the same program, the same pool, and the same relay infrastructure. You build the frontend. Signito handles the cryptography, the relay, and the on-chain enforcement.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              title: "One program for everyone",
              body: "You call the Signito program directly. No separate deployment. No whitelisting. Anyone can integrate.",
            },
            {
              title: "Relay included",
              body: "The 2-TX StealthSend flow requires a relay to complete. Signito runs the relay. You submit TX1 on-chain and POST the recipient to the relay API.",
            },
            {
              title: "Fees are automatic",
              body: "A 0.15% fee is taken from each transaction by the relay before the payout. You do not need to collect or forward fees.",
            },
          ].map((c) => (
            <div key={c.title} className="border border-border bg-card p-5">
              <h3 className="font-['Space_Grotesk'] font-bold text-foreground mb-2 text-sm">{c.title}</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Key addresses</SectionTitle>
        <div className="border border-border overflow-hidden">
          {[
            { label: "Program ID", value: PROGRAM_ID, note: "The on-chain program. Use this as the programId in all SDK calls." },
            { label: "Pool PDA",   value: POOL_PDA,   note: "Shared liquidity pool. Derived from seeds [\"pool\"] and the program ID." },
            { label: "sSOL Mint",  value: SSOL_MINT,  note: "SPL Token-2022 NonTransferable mint. Users receive sSOL after shielding SOL." },
          ].map((row, i) => (
            <div key={row.label} className={`flex flex-col gap-1 px-5 py-4 text-sm ${i < 2 ? "border-b border-border" : ""}`}>
              <span className="text-[10px] font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest">{row.label}</span>
              <code className="font-['JetBrains_Mono'] text-xs text-primary break-all">{row.value}</code>
              <span className="text-muted-foreground text-xs">{row.note}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Integration paths</SectionTitle>
        <div className="flex flex-col gap-4">
          <div className="border border-border bg-card p-5">
            <SubTitle>TypeScript / JavaScript SDK</SubTitle>
            <p className="text-muted-foreground text-sm leading-relaxed mb-3">
              The most common path. Use <code className="font-['JetBrains_Mono'] text-xs bg-muted px-1 py-0.5">@coral-xyz/anchor</code> with the Signito IDL to call program instructions from your frontend or backend. Works with any Solana wallet adapter.
            </p>
            <a href="/integrate/sdk" className="text-primary font-['JetBrains_Mono'] text-xs hover:underline">Read the SDK guide</a>
          </div>
          <div className="border border-border bg-card p-5">
            <SubTitle>Relay API</SubTitle>
            <p className="text-muted-foreground text-sm leading-relaxed mb-3">
              The StealthSend flow uses two transactions to break the on-chain link between sender and recipient. Your app submits TX1 on-chain, then calls the Signito relay API to complete the payout. The relay runs <code className="font-['JetBrains_Mono'] text-xs bg-muted px-1 py-0.5">process_queue</code> and sends SOL to the recipient with no traceable connection.
            </p>
            <a href="/integrate/relay" className="text-primary font-['JetBrains_Mono'] text-xs hover:underline">Read the Relay API guide</a>
          </div>
          <div className="border border-border bg-card p-5">
            <SubTitle>CPI (Cross-Program Invocation)</SubTitle>
            <p className="text-muted-foreground text-sm leading-relaxed mb-3">
              If you are building your own Solana program in Rust and want to call Signito instructions from on-chain code, use Anchor CPI. Add the Signito program as a dependency, import the IDL types, and invoke instructions directly from your program logic.
            </p>
            <a href="/integrate/cpi" className="text-primary font-['JetBrains_Mono'] text-xs hover:underline">Read the CPI guide</a>
          </div>
        </div>
      </div>

      <div>
        <SectionTitle>What happens on-chain</SectionTitle>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          When a user shields SOL through your app, the following happens:
        </p>
        <CodeBlock>{`1. Your app calls shield() on the Signito program.
2. The program creates a UserState PDA bound to a fresh sSOL token account.
3. SOL moves into the shared pool_pda. sSOL is minted to the user.
4. The user's identity is now decoupled from the SOL on-chain.

To unshield (withdraw):
5. Your app submits a burn_and_queue() transaction. sSOL is burned.
6. Your app POSTs the recipient address to the Signito relay API.
7. The relay calls process_queue(), sending SOL from the pool to the recipient.
8. No on-chain account links TX5 to TX7. The transfer is private.`}</CodeBlock>
      </div>

      <NextPage href="/integrate/sdk" label="TypeScript SDK" description="Step-by-step guide to calling Signito from JavaScript or TypeScript" />
    </div>
  );
}
