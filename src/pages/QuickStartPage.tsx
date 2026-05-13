import { motion } from "framer-motion";

const STEPS = [
  "Install a Solana wallet (Phantom, Solflare, or Backpack)",
  "Get SOL from an exchange or bridge",
  "Go to https://signito.org",
  "Click \"Launch App\" to open the dashboard",
  "Click \"Connect Wallet\" and select your wallet",
  "Navigate to SafeVault and deposit tokens",
  "Use StealthSend or AirSign for private transfers"
];

export default function QuickStartPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-8"
    >
      <div>
        <div className="text-primary font-mono text-sm mb-4">GET STARTED</div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-6">Quick Start</h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          Follow these steps to start using Signito on Solana Mainnet.
        </p>
      </div>

      <div className="space-y-4 mt-4">
        {STEPS.map((step, index) => (
          <div key={index} className="border border-border bg-card p-6 flex items-start gap-6">
            <div className="w-8 h-8 rounded-full border border-primary flex items-center justify-center text-primary font-mono shrink-0">
              {index + 1}
            </div>
            <div className="flex-1 pt-1">
              <p className="text-foreground">{step}</p>
              {index === 1 && (
                <div className="mt-4 border border-border bg-background p-4 font-mono text-sm text-muted-foreground overflow-x-auto">
                  https://faucet.solana.com
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}