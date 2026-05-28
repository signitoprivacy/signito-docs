import { PageHeader, SectionTitle, CodeBlock, Callout, StepCard, NextPage } from "@/components/DocComponents";

export default function StealthSendGuidePage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Get Started"
        title="StealthSend Guide"
        subtitle="Deposit tokens into a shared ZK pool and withdraw to any address with no on-chain link between the two operations."
      />

      <div>
        <SectionTitle>How it Works</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-5">
          StealthSend uses a commitment/nullifier scheme. Deposits create a Pedersen commitment in a Merkle tree. Withdrawals prove membership in that tree using a Groth16 ZK-SNARK proof generated in-browser. The proof reveals nothing about which commitment is being consumed.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: "At deposit", value: "commitment = Poseidon(secret, nullifier) is added to the Merkle tree. Nothing else is recorded." },
            { label: "At withdrawal", value: "A Groth16 proof shows knowledge of (secret, nullifier) matching a commitment in the tree, without revealing which one." },
            { label: "On-chain state", value: "Only commitment hashes and consumed nullifier hashes are stored. No deposit-to-withdrawal link is ever recorded." },
            { label: "Gas", value: "SignitoRelay co-signs as fee payer. The withdrawal wallet needs zero SOL balance, preventing funding traces." },
          ].map((row) => (
            <div key={row.label} className="border border-border bg-card p-4">
              <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-1">{row.label}</div>
              <div className="text-sm text-muted-foreground leading-relaxed">{row.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Deposit Flow</SectionTitle>
        <div className="flex flex-col gap-3 mb-5">
          {[
            { n: 1, title: "Select token and amount", body: "Go to StealthSend. Choose the token and the fixed denomination you want to deposit." },
            { n: 2, title: "Generate secret note", body: "The browser generates a random 64-byte secret note: commitment = Poseidon(secret, nullifier). Save this note securely. It is the only thing that allows you to withdraw." },
            { n: 3, title: "Deposit on-chain", body: "The commitment is submitted to the pool Merkle tree. Your wallet pays the deposit transaction fee. Once confirmed, your deposit is live in the pool." },
          ].map((s) => (
            <StepCard key={s.n} n={s.n} title={s.title}>{s.body}</StepCard>
          ))}
        </div>
        <Callout type="warning">
          The secret note is generated client-side and never stored server-side. If you lose it, the deposit is permanently inaccessible. Store it separately from your seed phrase and vault code.
        </Callout>
      </div>

      <div>
        <SectionTitle>Withdrawal Flow</SectionTitle>
        <div className="flex flex-col gap-3 mb-5">
          {[
            { n: 1, title: "Use a fresh wallet", body: "For maximum privacy, the receiving wallet should have no prior transaction history and no SOL balance. The relay pays gas, so no funding is needed." },
            { n: 2, title: "Enter secret note and destination", body: "In the StealthSend panel, paste your secret note and enter the destination wallet address. The browser reconstructs the commitment." },
            { n: 3, title: "Generate ZK proof", body: "The browser runs the Groth16 circuit using snarkjs. This takes 3 to 8 seconds on a modern device. No proof data is sent to any server before submission." },
            { n: 4, title: "Relay submits the transaction", body: "SignitoRelay co-signs as fee payer and submits the transaction. The nullifier is marked as consumed on-chain. Tokens arrive at the destination." },
          ].map((s) => (
            <StepCard key={s.n} n={s.n} title={s.title}>{s.body}</StepCard>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>ZK Proof Structure</SectionTitle>
        <CodeBlock>{`// Groth16 circuit public inputs (visible on-chain):
//   root         - Merkle root of commitment tree
//   nullifier_hash - hash of nullifier (reveals nothing about secret)
//   recipient    - destination wallet
//   amount       - withdrawal amount

// Private inputs (stay in browser, never transmitted):
//   secret       - random 32-byte value from secret note
//   nullifier    - random 32-byte value from secret note
//   path         - Merkle proof of commitment in tree

// Circuit constraints (verified by Groth16):
//   commitment = Poseidon(secret, nullifier)
//   nullifier_hash = Poseidon(nullifier)
//   MerkleVerify(root, commitment, path) == true`}</CodeBlock>
      </div>

      <div className="border border-border bg-card p-5">
        <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-3">Privacy best practices</div>
        <ul className="flex flex-col gap-2">
          {[
            "Wait some time between deposit and withdrawal for maximum anonymity set size",
            "Use a completely fresh wallet address for each withdrawal",
            "Do not reuse secret notes across multiple deposits",
            "Avoid any on-chain activity from the withdrawal wallet before claiming",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className="text-primary shrink-0 font-['JetBrains_Mono'] text-xs mt-0.5">--</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <NextPage href="/quick-start/airsign" label="AirSign Guide" description="Create offline vouchers and deliver via QR code" />
    </div>
  );
}
