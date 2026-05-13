import { motion } from "framer-motion";

export default function ProgramsPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-8"
    >
      <div>
        <div className="text-primary font-mono text-sm mb-4">TECHNICAL REFERENCE</div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-6">Programs</h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          The Signito protocol is composed of three core Solana programs.
        </p>
      </div>

      <div className="space-y-8 mt-4">
        <div className="border border-border bg-card p-6 flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <h2 className="font-mono text-xl font-bold text-foreground">signito_vault</h2>
            <span className="px-2 py-1 text-xs font-mono border border-primary text-primary">Live on Mainnet</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-2">
            <div className="md:col-span-1 text-sm font-bold text-muted-foreground uppercase tracking-wider">Purpose</div>
            <div className="md:col-span-3 text-muted-foreground">Manages OTS Protocol vaults for SPL token deposits and withdrawals</div>
            
            <div className="md:col-span-1 text-sm font-bold text-muted-foreground uppercase tracking-wider">Instructions</div>
            <div className="md:col-span-3 font-mono text-sm text-foreground">deposit, withdraw, transfer (commit/reveal), refillChain</div>
            
            <div className="md:col-span-1 text-sm font-bold text-muted-foreground uppercase tracking-wider">Concept</div>
            <div className="md:col-span-3 text-muted-foreground">PBKDF2 hash chain, each withdrawal consumes one OTS</div>
          </div>
        </div>

        <div className="border border-border bg-card p-6 flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <h2 className="font-mono text-xl font-bold text-foreground">signito_zk</h2>
            <span className="px-2 py-1 text-xs font-mono border border-primary text-primary">Live on Mainnet</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-2">
            <div className="md:col-span-1 text-sm font-bold text-muted-foreground uppercase tracking-wider">Purpose</div>
            <div className="md:col-span-3 text-muted-foreground">Manages ZK privacy pool with Groth16 proof verification</div>
            
            <div className="md:col-span-1 text-sm font-bold text-muted-foreground uppercase tracking-wider">Instructions</div>
            <div className="md:col-span-3 font-mono text-sm text-foreground">shield (deposit to pool), unshield (withdraw with proof)</div>
            
            <div className="md:col-span-1 text-sm font-bold text-muted-foreground uppercase tracking-wider">Circuit</div>
            <div className="md:col-span-3 text-muted-foreground">Groth16 circuit for commitment/nullifier scheme</div>
          </div>
        </div>

        <div className="border border-border bg-card p-6 flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <h2 className="font-mono text-xl font-bold text-foreground">signito_token</h2>
            <span className="px-2 py-1 text-xs font-mono border border-primary text-primary">Live on Mainnet</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-2">
            <div className="md:col-span-1 text-sm font-bold text-muted-foreground uppercase tracking-wider">Purpose</div>
            <div className="md:col-span-3 text-muted-foreground">Mints non-transferable sToken receipts using SPL Token-2022 NonTransferable extension</div>
            
            <div className="md:col-span-1 text-sm font-bold text-muted-foreground uppercase tracking-wider">Naming</div>
            <div className="md:col-span-3 font-mono text-sm text-foreground">s prefix (sSOL, sUSDC)</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}