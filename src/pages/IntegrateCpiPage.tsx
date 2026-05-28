import { PageHeader, SectionTitle, SubTitle, CodeBlock, Callout, NextPage } from "@/components/DocComponents";

export default function IntegrateCpiPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Integrate"
        title="CPI Integration"
        subtitle="Call Signito instructions directly from your own Solana program using Anchor Cross-Program Invocation. Use this when your on-chain logic needs to trigger a shield or deposit as part of a larger transaction."
      />

      <Callout type="info">
        CPI lets your Solana program call the Signito program as part of the same transaction. This is useful if you want to automatically shield funds when a user interacts with your protocol, without requiring a separate transaction from the user.
      </Callout>

      <div>
        <SectionTitle>What is CPI?</SectionTitle>
        <p className="text-muted-foreground text-sm leading-relaxed">
          CPI stands for Cross-Program Invocation. On Solana, one program can call another program's instructions from within a transaction. Your program code can invoke <code className="font-['JetBrains_Mono'] text-xs bg-muted px-1">shield</code> or <code className="font-['JetBrains_Mono'] text-xs bg-muted px-1">deposit</code> on the Signito program, and both your instruction and the Signito instruction will execute atomically in the same transaction. If either fails, the entire transaction is rolled back.
        </p>
      </div>

      <div>
        <SectionTitle>Step 1: Add Signito as a dependency</SectionTitle>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          In your program's <code className="font-['JetBrains_Mono'] text-xs bg-muted px-1">Cargo.toml</code>, add the Signito vault program as a dependency. This gives you access to the account types and CPI module.
        </p>
        <CodeBlock>{`# programs/your-program/Cargo.toml

[dependencies]
anchor-lang  = { version = "0.31.0", features = ["init-if-needed"] }
anchor-spl   = { version = "0.31.0" }

# Add the Signito vault program for CPI
signito-vault = {
  git = "https://github.com/signitoprivacy/signito-vault",
  features = ["cpi"]
}`}</CodeBlock>
        <Callout type="warning">
          Make sure to enable the <code className="font-['JetBrains_Mono'] text-xs">cpi</code> feature. Without it, the CPI module and generated account structs will not be available in your program.
        </Callout>
      </div>

      <div>
        <SectionTitle>Step 2: Import CPI types in your program</SectionTitle>
        <CodeBlock>{`use anchor_lang::prelude::*;
use signito_vault::cpi::accounts::Shield as SignitoShieldAccounts;
use signito_vault::cpi::shield as signito_shield;
use signito_vault::program::SignitoVault;
use signito_vault::ShieldArgs;`}</CodeBlock>
      </div>

      <div>
        <SectionTitle>Step 3: Add Signito accounts to your instruction context</SectionTitle>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          Your instruction context needs to include all accounts required by the Signito <code className="font-['JetBrains_Mono'] text-xs bg-muted px-1">shield</code> instruction, plus the program account itself.
        </p>
        <CodeBlock>{`#[derive(Accounts)]
pub struct YourInstruction<'info> {
  // --- your program's own accounts ---
  #[account(mut)]
  pub user: Signer<'info>,

  // --- Signito accounts needed for CPI ---
  /// CHECK: Signito program validates this
  #[account(mut)]
  pub pool_pda: AccountInfo<'info>,

  /// CHECK: Signito program validates this
  #[account(mut)]
  pub user_state: AccountInfo<'info>,

  /// CHECK: sSOL mint managed by Signito
  #[account(mut)]
  pub ssol_mint: AccountInfo<'info>,

  /// CHECK: user's sSOL token account
  #[account(mut)]
  pub stoken_ata: AccountInfo<'info>,

  pub signito_vault_program: Program<'info, SignitoVault>,
  pub token_program: AccountInfo<'info>,
  pub system_program: Program<'info, System>,
}`}</CodeBlock>
      </div>

      <div>
        <SectionTitle>Step 4: Call shield via CPI</SectionTitle>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          Inside your instruction handler, build the CPI context and call the Signito shield instruction.
        </p>
        <CodeBlock>{`pub fn your_handler(ctx: Context<YourInstruction>, amount: u64) -> Result<()> {
  // --- your program logic here ---

  // Build the CPI context for Signito shield
  let cpi_accounts = SignitoShieldAccounts {
    owner:      ctx.accounts.user.to_account_info(),
    pool_pda:   ctx.accounts.pool_pda.to_account_info(),
    user_state: ctx.accounts.user_state.to_account_info(),
    ssol_mint:  ctx.accounts.ssol_mint.to_account_info(),
    stoken_ata: ctx.accounts.stoken_ata.to_account_info(),
    token_program:  ctx.accounts.token_program.to_account_info(),
    system_program: ctx.accounts.system_program.to_account_info(),
  };

  let cpi_ctx = CpiContext::new(
    ctx.accounts.signito_vault_program.to_account_info(),
    cpi_accounts,
  );

  // Call shield: amount in lamports, chain_tip and chain_depth
  // must be precomputed client-side and passed as instruction arguments
  signito_shield(cpi_ctx, ShieldArgs {
    amount: amount,
    chain_tip:   ctx.accounts.chain_tip,   // [u8; 32]
    chain_depth: ctx.accounts.chain_depth, // u32
  })?;

  // --- continue your program logic ---
  Ok(())
}`}</CodeBlock>
      </div>

      <div>
        <SectionTitle>Important notes for CPI callers</SectionTitle>
        <div className="flex flex-col gap-3">
          {[
            {
              title: "OTS chain tip must be computed client-side",
              body: "The chain_tip and chain_depth are derived from the user's vault code using PBKDF2 and SHA-256. This computation happens in the browser or your backend, not on-chain. Pass them as instruction arguments when building the transaction.",
            },
            {
              title: "The vault code is never on-chain",
              body: "Your program must not log, store, or transmit the vault code in any account data. It must only appear as a client-side input that produces the chain_tip hash.",
            },
            {
              title: "All Signito accounts must be passed",
              body: "Anchor will not auto-resolve Signito accounts when called via CPI from your program. You must include all required accounts explicitly in your instruction context.",
            },
            {
              title: "Fees still apply",
              body: "The 0.15% protocol fee applies to all transactions processed through the Signito relay, including those triggered by CPI. The fee is collected by the relay at payout time, not at the point of the CPI call.",
            },
          ].map((item) => (
            <div key={item.title} className="border border-border bg-card px-4 py-3">
              <h4 className="font-['Space_Grotesk'] font-bold text-sm text-foreground mb-1">{item.title}</h4>
              <p className="text-muted-foreground text-xs leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Program ID</SectionTitle>
        <p className="text-muted-foreground text-sm leading-relaxed mb-3">
          When calling Signito via CPI, the program you are invoking is:
        </p>
        <CodeBlock>{`// Solana Mainnet
pub const SIGNITO_VAULT_PROGRAM_ID: &str =
  "HyciDEYB9hXdmmLMexTHv2QYDaJmuZr1AF7sipBbVLLH";`}</CodeBlock>
      </div>

      <Callout type="tip">
        If you get a "program not found" error during local testing, make sure your local validator has the Signito program loaded. Use <code className="font-['JetBrains_Mono'] text-xs">solana-test-validator --clone HyciDEYB9hXdmmLMexTHv2QYDaJmuZr1AF7sipBbVLLH --url mainnet-beta</code> to clone the program from mainnet into your local validator.
      </Callout>
    </div>
  );
}
