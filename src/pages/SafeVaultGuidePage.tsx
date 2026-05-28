import { PageHeader, SectionTitle, CodeBlock, Callout, StepCard, NextPage } from "@/components/DocComponents";

export default function SafeVaultGuidePage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Get Started"
        title="Shielded Vault Guide"
        subtitle="Shield SPL tokens behind an OTS hash chain. Every withdrawal requires the next one-time signature derived from your vault code, independent of your private key."
      />

      <div>
        <SectionTitle>Step 1: Choose a Vault Code</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-5">
          Your vault code is an 8-character alphanumeric string you choose and memorize. It seeds the entire PBKDF2 hash chain that generates your withdrawal credentials. Choose something memorable but not guessable.
        </p>
        <div className="flex flex-col gap-3 mb-5">
          <Callout type="warning">
            Write your vault code on paper and store it somewhere safe before shielding any funds. There is no recovery mechanism. If you lose it, your shielded balance is permanently inaccessible.
          </Callout>
          <Callout type="info">
            The vault code is never sent to any server, never written to any database, and never visible on-chain. It exists only in your memory or a separate offline record.
          </Callout>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Good", example: "R7mX9qAz", ok: true },
            { label: "Good", example: "4Kp2nWsE", ok: true },
            { label: "Weak", example: "12345678", ok: false },
            { label: "Weak", example: "aaaabbbb", ok: false },
          ].map((ex, i) => (
            <div key={i} className={`border p-3 text-center ${ex.ok ? "border-green-500/30 bg-green-500/5" : "border-red-500/30 bg-red-500/5"}`}>
              <div className={`text-[10px] font-['JetBrains_Mono'] uppercase tracking-widest mb-1 ${ex.ok ? "text-green-600 dark:text-green-500" : "text-red-500 dark:text-red-400"}`}>{ex.label}</div>
              <code className="font-['JetBrains_Mono'] text-sm text-foreground">{ex.example}</code>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Step 2: Shield Tokens</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-5">
          Go to the Shielded Vault tab. Select the token and amount. Enter your vault code. Set a chain depth (32 recommended). Click Shield.
        </p>
        <CodeBlock>{`// What happens on shield (client-side):
chain[0]  = vault_code
chain[i]  = SHA-256(chain[i-1])

// Chain depth 32: the tip committed on-chain is chain[32]
stored_tip = chain[32]   // this is sent to the server

// The vault code (chain[0]) never leaves the browser
// Only the tip hash is recorded server-side and on-chain`}</CodeBlock>
        <div className="mt-4">
          <Callout type="tip">
            Start with a chain depth of 32. This gives you 32 withdrawal operations before needing to refill. You can add more depth at any time with "Refill Chain", which also requires your vault code.
          </Callout>
        </div>
      </div>

      <div>
        <SectionTitle>Step 3: Withdraw (Unshield)</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-5">
          To withdraw, enter your vault code. The browser derives the pre-image at the current chain depth. The relay verifies the SHA-256 hash matches the stored tip, then submits the unshield transaction.
        </p>
        <CodeBlock>{`// What happens on unshield:
// 1. You enter vault code in browser
// 2. Browser derives: pre_image = chain[current_depth - 1]
// 3. POST /api/vault/unshield with { preimage, amount, destination }
// 4. Server: SHA-256(preimage) == stored_tip? -> proceed
// 5. stored_tip advances to pre_image (depth decrements by 1)
// 6. Transaction submitted to Solana
// 7. Tokens arrive at destination wallet`}</CodeBlock>
        <div className="mt-4">
          <Callout type="info">
            Each pre-image is valid exactly once. After it is consumed, that depth level cannot be reused. Replay attacks are cryptographically impossible.
          </Callout>
        </div>
      </div>

      <div>
        <SectionTitle>Refill the Chain</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-5">
          When your chain depth reaches zero, you must refill before withdrawing again. Refilling extends the chain using your vault code and requires proving ownership of the current tip.
        </p>
        <div className="flex flex-col gap-3">
          {[
            { n: 1, title: "Enter vault code", body: "The browser re-derives the full chain from your vault code." },
            { n: 2, title: "Set new depth", body: "Choose how many additional withdrawal operations to add (e.g. 32 more)." },
            { n: 3, title: "Submit refill", body: "The server verifies your current tip pre-image, then records the new extended tip." },
          ].map((s) => (
            <StepCard key={s.n} n={s.n} title={s.title}>{s.body}</StepCard>
          ))}
        </div>
      </div>

      <div className="border border-border bg-card p-5">
        <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-4">Security Checklist</div>
        <ul className="flex flex-col gap-2">
          {[
            "Write your vault code on paper before shielding",
            "Store the paper copy in a separate location from your seed phrase",
            "Do not store your vault code in a password manager or cloud note",
            "Do not share your vault code with anyone, including Signito",
            "If you suspect your vault code was exposed, unshield all funds immediately using the remaining OTS depth",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="text-primary shrink-0 font-['JetBrains_Mono'] text-xs mt-0.5">--</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <NextPage href="/quick-start/stealthsend" label="StealthSend Guide" description="Send tokens with full on-chain privacy using ZK proofs" />
    </div>
  );
}
