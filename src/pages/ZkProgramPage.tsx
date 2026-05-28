import { PageHeader, SectionTitle, CodeBlock, NextPage } from "@/components/DocComponents";

function Row({ cols }: { cols: string[] }) {
  return (
    <div className="grid grid-cols-3 text-xs border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
      {cols.map((c, i) => (
        <div key={i} className={`px-4 py-3 ${i < cols.length - 1 ? "border-r border-border" : ""} ${i === 0 ? "font-['JetBrains_Mono'] text-primary" : "text-muted-foreground"}`}>{c}</div>
      ))}
    </div>
  );
}

export default function ZkProgramPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Programs"
        title="signito_zk"
        subtitle="Manages the StealthSend ZK privacy pool. Accepts Pedersen commitment deposits and verifies Groth16 withdrawal proofs on-chain."
      />

      <div>
        <SectionTitle>Instructions</SectionTitle>
        <div className="border border-border overflow-hidden">
          <div className="grid grid-cols-3 text-xs border-b border-border bg-muted">
            <div className="px-4 py-2 text-muted-foreground border-r border-border font-['JetBrains_Mono'] uppercase tracking-wider">Instruction</div>
            <div className="px-4 py-2 text-muted-foreground border-r border-border font-['JetBrains_Mono'] uppercase tracking-wider">Arguments</div>
            <div className="px-4 py-2 text-muted-foreground font-['JetBrains_Mono'] uppercase tracking-wider">Description</div>
          </div>
          <Row cols={["shield", "commitment: [u8;32], amount: u64", "Deposit tokens. Adds the Pedersen commitment to the pool Merkle tree."]} />
          <Row cols={["unshield", "proof: Vec<u8>, nullifier: [u8;32], recipient: Pubkey", "Withdraw from pool with Groth16 proof. Marks nullifier as consumed."]} />
          <Row cols={["private_send", "proof: Vec<u8>, nullifier: [u8;32], new_commitment: [u8;32]", "Move value within the pool. No owner wallet in accounts: full on-chain privacy."]} />
        </div>
      </div>

      <div>
        <SectionTitle>Circuit Design</SectionTitle>
        <CodeBlock>{`// Groth16 Circom circuit
//
// Public inputs (visible on-chain at withdrawal):
//   root            Merkle root of commitment tree
//   nullifier_hash  hash of nullifier (reveals nothing about secret)
//   recipient       destination wallet pubkey
//   amount          withdrawal amount
//
// Private inputs (generated in browser, never transmitted):
//   secret          random 32-byte value from secret note
//   nullifier       random 32-byte value from secret note
//   path            Merkle proof of commitment in tree
//
// Circuit constraints verified by Groth16:
//   commitment      = Poseidon(secret, nullifier)
//   nullifier_hash  = Poseidon(nullifier)
//   MerkleVerify(root, commitment, path) == true
//
// Result: withdrawal proves knowledge of (secret, nullifier) for
//         some commitment in the tree, without revealing which one.`}</CodeBlock>
      </div>

      <div>
        <SectionTitle>Privacy Properties</SectionTitle>
        <div className="flex flex-col gap-2">
          {[
            "On deposit: only the Pedersen commitment hash is stored. Amount is not publicly associated with a wallet.",
            "On withdrawal: only the nullifier hash appears. No link to the original commitment is recorded.",
            "private_send has NO owner wallet in the accounts list. An on-chain observer cannot determine who initiated the transfer.",
            "Nullifier PDAs prevent double-spend: once consumed, a commitment cannot be withdrawn again.",
            "The Merkle root advances with each deposit, providing a growing anonymity set for all users.",
          ].map((p, i) => (
            <div key={i} className="flex items-start gap-3 text-sm text-muted-foreground border border-border bg-card px-4 py-3">
              <span className="text-green-600 dark:text-green-500 font-['JetBrains_Mono'] text-xs shrink-0 mt-0.5">OK</span>
              {p}
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Accounts</SectionTitle>
        <div className="border border-border overflow-hidden">
          <div className="grid grid-cols-3 text-xs border-b border-border bg-muted">
            <div className="px-4 py-2 text-muted-foreground border-r border-border font-['JetBrains_Mono'] uppercase tracking-wider">Account</div>
            <div className="px-4 py-2 text-muted-foreground border-r border-border font-['JetBrains_Mono'] uppercase tracking-wider">Seeds</div>
            <div className="px-4 py-2 text-muted-foreground font-['JetBrains_Mono'] uppercase tracking-wider">Description</div>
          </div>
          <Row cols={["PoolPDA", `["pool"]`, "Shared pool holding all StealthSend deposits. One for the whole protocol."]} />
          <Row cols={["CommitmentPDA", `["commitment", commitment_hash]`, "Created on each deposit. Stores the commitment in the Merkle tree."]} />
          <Row cols={["NullifierPDA", `["nullifier", nullifier_hash]`, "Created on each withdrawal. Its existence proves a commitment was consumed."]} />
        </div>
      </div>

      <NextPage href="/programs/token" label="signito_token" description="Non-transferable sToken and aToken minting via SPL Token-2022" />
    </div>
  );
}
