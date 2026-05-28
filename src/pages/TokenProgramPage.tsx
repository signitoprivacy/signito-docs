import { PageHeader, SectionTitle, NextPage } from "@/components/DocComponents";

export default function TokenProgramPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Programs"
        title="signito_token"
        subtitle="Mints non-transferable receipt tokens using the SPL Token-2022 NonTransferable extension. sTokens represent shielded balances. aTokens represent AirSign voucher claims."
      />

      <div>
        <SectionTitle>Token Naming</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-5">
          All Signito receipt tokens use the <code className="font-['JetBrains_Mono'] text-sm bg-muted px-1.5 py-0.5 border border-border">s</code> prefix for shielded tokens and <code className="font-['JetBrains_Mono'] text-sm bg-muted px-1.5 py-0.5 border border-border">a</code> prefix for AirSign voucher tokens.
        </p>
        <div className="border border-border overflow-hidden">
          <div className="grid grid-cols-3 text-xs border-b border-border bg-muted">
            <div className="px-4 py-2 text-muted-foreground border-r border-border font-['JetBrains_Mono'] uppercase tracking-wider">Underlying</div>
            <div className="px-4 py-2 text-muted-foreground border-r border-border font-['JetBrains_Mono'] uppercase tracking-wider">sToken (shielded)</div>
            <div className="px-4 py-2 text-muted-foreground font-['JetBrains_Mono'] uppercase tracking-wider">aToken (voucher)</div>
          </div>
          {[["SOL", "sSOL", "aSOL"], ["USDC", "sUSDC", "aUSDC"], ["USDT", "sUSDT", "aUSDT"], ["Any SPL", "s{SYMBOL}", "a{SYMBOL}"]].map(([u, s, a]) => (
            <div key={u} className="grid grid-cols-3 text-xs border-b border-border last:border-0">
              <div className="px-4 py-3 text-muted-foreground border-r border-border font-['JetBrains_Mono']">{u}</div>
              <div className="px-4 py-3 text-primary border-r border-border font-['JetBrains_Mono']">{s}</div>
              <div className="px-4 py-3 text-foreground font-['JetBrains_Mono']">{a}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>SPL Token-2022 NonTransferable Extension</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-5">
          sTokens and aTokens use the SPL Token-2022 NonTransferable extension. Standard SPL transfer instructions will fail for these tokens. They can only be minted and burned by the Signito program. This prevents users from accidentally or maliciously moving receipt tokens to wallets that are not authorized to redeem them.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-border bg-card p-5">
            <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-3">Allowed operations</div>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              {["Mint (by Signito program on shield)", "Burn (by Signito program on unshield)", "View balance in wallet", "Use as ATA reference for UserState PDA derivation"].map((op) => (
                <li key={op} className="flex gap-2"><span className="text-green-600 dark:text-green-500 shrink-0">OK</span>{op}</li>
              ))}
            </ul>
          </div>
          <div className="border border-border bg-card p-5">
            <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-3">Blocked operations</div>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              {["Standard SPL transfer to another wallet", "Delegation to a third party", "Setting a close authority", "Any movement outside the Signito program"].map((op) => (
                <li key={op} className="flex gap-2"><span className="text-red-500 dark:text-red-400 shrink-0">--</span>{op}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div>
        <SectionTitle>Instructions</SectionTitle>
        <div className="border border-border overflow-hidden">
          <div className="grid grid-cols-3 text-xs border-b border-border bg-muted">
            <div className="px-4 py-2 text-muted-foreground border-r border-border font-['JetBrains_Mono'] uppercase tracking-wider">Instruction</div>
            <div className="px-4 py-2 text-muted-foreground border-r border-border font-['JetBrains_Mono'] uppercase tracking-wider">Arguments</div>
            <div className="px-4 py-2 text-muted-foreground font-['JetBrains_Mono'] uppercase tracking-wider">Description</div>
          </div>
          {[
            ["mint_stoken", "amount: u64, recipient: Pubkey", "Mint sToken receipts to a wallet after a successful vault deposit."],
            ["burn_stoken", "amount: u64", "Burn sToken receipts when unshielding from a vault."],
            ["mint_atoken", "amount: u64, nonce: [u8;32], expiry: i64", "Mint aToken for an AirSign voucher. Records nonce and expiry."],
            ["burn_atoken", "nonce: [u8;32]", "Burn aToken when an AirSign voucher is claimed or revoked."],
          ].map(([ins, args, desc]) => (
            <div key={ins} className="grid grid-cols-3 text-xs border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
              <div className="px-4 py-3 border-r border-border font-['JetBrains_Mono'] text-primary">{ins}</div>
              <div className="px-4 py-3 border-r border-border text-muted-foreground font-['JetBrains_Mono']">{args}</div>
              <div className="px-4 py-3 text-muted-foreground">{desc}</div>
            </div>
          ))}
        </div>
      </div>

      <NextPage href="/programs/pdas" label="PDAs and Accounts" description="All program-derived accounts used across the Signito protocol" />
    </div>
  );
}
