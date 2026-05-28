import { PageHeader, NextPage } from "@/components/DocComponents";

export default function QuickStartPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Get Started"
        title="Quick Start"
        subtitle="From zero to your first shielded transaction. Follow the guides in order or jump directly to the feature you need."
      />

      {/* Prerequisites */}
      <div className="border border-border bg-card p-6">
        <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-4">Prerequisites</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Solana wallet", detail: "Phantom, Solflare, or Backpack" },
            { label: "SOL balance", detail: "At least 0.05 SOL for deposits and setup (relay covers gas for withdrawals)" },
            { label: "SPL tokens", detail: "Any token you want to shield" },
          ].map((item) => (
            <div key={item.label} className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <div>
                <div className="text-sm font-semibold text-foreground">{item.label}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{item.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Guide cards */}
      <div>
        <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-foreground border-b border-border pb-3 mb-6">Guides</h2>
        <div className="flex flex-col gap-3">
          {[
            {
              n: "01",
              href: "/quick-start/safevault",
              title: "Shielded Vault Guide",
              desc: "Choose a vault code, shield tokens, and withdraw with OTS verification. Covers chain depth, refill, and security best practices.",
            },
            {
              n: "02",
              href: "/quick-start/stealthsend",
              title: "StealthSend Guide",
              desc: "Deposit tokens into the ZK privacy pool and withdraw to any address with no on-chain link. Covers secret notes, ZK proof generation, and relay.",
            },
            {
              n: "03",
              href: "/quick-start/airsign",
              title: "AirSign Guide",
              desc: "Create offline Ed25519 vouchers, deliver via QR code, and let recipients claim on-chain. Covers sender flow, recipient flow, expiry, and revocation.",
            },
          ].map((guide) => (
            <a
              key={guide.href}
              href={guide.href}
              className="group border border-border bg-card p-5 flex items-start gap-5 hover:border-primary transition-colors"
            >
              <div className="shrink-0 w-8 h-8 border border-primary flex items-center justify-center font-['JetBrains_Mono'] text-xs text-primary font-bold">
                {guide.n}
              </div>
              <div className="flex-1">
                <div className="font-['Space_Grotesk'] font-bold text-foreground group-hover:text-primary transition-colors mb-1">
                  {guide.title}
                </div>
                <div className="text-sm text-muted-foreground leading-relaxed">{guide.desc}</div>
              </div>
              <div className="text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-1">→</div>
            </a>
          ))}
        </div>
      </div>

      <NextPage href="/quick-start/safevault" label="Shielded Vault Guide" description="Start with the OTS Protocol vault" />
    </div>
  );
}
