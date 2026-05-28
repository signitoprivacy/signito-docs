import { PageHeader, SectionTitle, NextPage } from "@/components/DocComponents";

export default function SecurityPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Introduction"
        title="Security Policy"
        subtitle="How to report vulnerabilities, the scope of our security program, and how Signito's architecture protects user funds independently of the team."
      />

      <div>
        <SectionTitle>Reporting a Vulnerability</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-4">
          If you discover a security vulnerability in Signito's on-chain programs, API, or frontend, report it privately before any public disclosure. Do not open a public GitHub issue or post about it in public channels.
        </p>
        <div className="border border-primary bg-primary/5 p-5 flex flex-col gap-3 mb-4">
          <div className="flex items-start gap-4">
            <span className="font-['JetBrains_Mono'] text-xs text-primary uppercase tracking-widest shrink-0 w-20 mt-0.5">Email</span>
            <a href="mailto:security@signito.org" className="text-sm text-foreground font-['JetBrains_Mono'] hover:text-primary transition-colors">security@signito.org</a>
          </div>
          <div className="flex items-start gap-4">
            <span className="font-['JetBrains_Mono'] text-xs text-primary uppercase tracking-widest shrink-0 w-20 mt-0.5">Response</span>
            <span className="text-sm text-muted-foreground">Initial acknowledgment within 48 hours. Critical issues triaged within 7 days.</span>
          </div>
          <div className="flex items-start gap-4">
            <span className="font-['JetBrains_Mono'] text-xs text-primary uppercase tracking-widest shrink-0 w-20 mt-0.5">Language</span>
            <span className="text-sm text-muted-foreground">English or Indonesian accepted.</span>
          </div>
        </div>
        <p className="text-muted-foreground leading-relaxed text-sm">
          Include as much detail as possible: steps to reproduce, affected component (program ID, endpoint, or page), potential impact, and any proof-of-concept. Encrypted email using PGP is welcome but not required.
        </p>
      </div>

      <div>
        <SectionTitle>Scope</SectionTitle>
        <div className="border border-border overflow-hidden mb-4">
          <div className="grid grid-cols-2 font-['JetBrains_Mono'] text-xs border-b border-border bg-muted">
            <div className="px-4 py-3 text-muted-foreground border-r border-border">In scope</div>
            <div className="px-4 py-3 text-muted-foreground">Out of scope</div>
          </div>
          {[
            ["On-chain programs (HyciDEYB9hXdmmLMexTHv2QYDaJmuZr1AF7sipBbVLLH)", "Social engineering or phishing attacks"],
            ["API server at signito.org/api", "Attacks requiring physical access to user devices"],
            ["Frontend at signito.org (fund-moving flows)", "Denial-of-service against the API"],
            ["OTS chain integrity and vault code derivation", "Theoretical issues with no practical impact"],
            ["ZK proof validation in StealthSend", "Issues in third-party libraries not introduced by us"],
            ["Relay and AirSign voucher verification", "Bugs in wallets Signito does not control"],
          ].map(([inScope, outScope]) => (
            <div key={inScope} className="grid grid-cols-2 text-xs border-b border-border last:border-0">
              <div className="px-4 py-3 text-foreground border-r border-border font-['JetBrains_Mono']">{inScope}</div>
              <div className="px-4 py-3 text-muted-foreground">{outScope}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Responsible Disclosure</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-4">
          We ask that you give us a reasonable window to investigate and remediate before any public disclosure. For critical vulnerabilities affecting live user funds, we request at minimum 14 days from the time of our acknowledgment. We will keep you informed of progress and coordinate the disclosure timeline with you.
        </p>
        <div className="flex flex-col gap-2">
          {[
            { label: "Report received", detail: "We acknowledge within 48 hours" },
            { label: "Triage", detail: "Severity assessed within 7 days" },
            { label: "Fix developed", detail: "Timeline depends on severity; critical issues prioritized" },
            { label: "Coordinated disclosure", detail: "Public post-mortem published after fix is live" },
          ].map((step, i) => (
            <div key={step.label} className="flex items-start gap-4 border border-border bg-card px-4 py-3">
              <span className="font-['JetBrains_Mono'] text-xs text-primary shrink-0 w-4 mt-0.5">{i + 1}</span>
              <div>
                <div className="text-sm font-semibold text-foreground">{step.label}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{step.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Privacy vs Security</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="border border-border bg-card p-5">
            <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-2">Privacy</div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              An observer cannot determine which deposit matches which withdrawal. Achieved by StealthSend using a ZK commitment/nullifier scheme. The Merkle tree holds commitments; only nullifier hashes appear on withdrawal.
            </p>
          </div>
          <div className="border border-border bg-card p-5">
            <div className="text-xs font-['JetBrains_Mono'] text-primary uppercase tracking-widest mb-2">Security</div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Funds cannot move even when the private key is fully compromised. Achieved by Shielded Vault: the OTS vault code is a completely independent secret. Knowing the private key does not give an attacker the vault code.
            </p>
          </div>
        </div>
        <p className="text-muted-foreground leading-relaxed">
          Standard Solana wallets provide neither property in isolation: a leaked private key immediately grants full signing authority. Signito decouples these guarantees from your private key entirely.
        </p>
      </div>

      <div>
        <SectionTitle>Attack Scenario Comparison</SectionTitle>
        <div className="border border-border overflow-hidden mb-4">
          <div className="grid grid-cols-3 font-['JetBrains_Mono'] text-xs border-b border-border bg-muted">
            <div className="px-4 py-3 text-muted-foreground border-r border-border">Attack scenario</div>
            <div className="px-4 py-3 text-muted-foreground border-r border-border">Standard wallet</div>
            <div className="px-4 py-3 text-primary">Signito Shielded Vault</div>
          </div>
          {[
            ["Private key extracted via phishing", "Funds drained immediately", "Safe: vault code still required"],
            ["Seed phrase captured by keylogger", "Full account compromise", "Safe: vault code is a separate secret"],
            ["Exchange hack, key in leaked database", "Funds drained by any holder of the key", "Safe: OTS reveal cannot be constructed"],
            ["Malware on signing device", "Signing authority taken over silently", "Safe: vault code was never on that device"],
            ["Server breach at Signito", "N/A (Signito holds no keys)", "Safe: vault code is never stored server-side"],
          ].map(([scenario, bad, good]) => (
            <div key={scenario} className="grid grid-cols-3 text-xs border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
              <div className="px-4 py-3 text-muted-foreground border-r border-border font-['JetBrains_Mono']">{scenario}</div>
              <div className="px-4 py-3 text-red-500 dark:text-red-400 border-r border-border">{bad}</div>
              <div className="px-4 py-3 text-green-600 dark:text-green-500">{good}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>The Vault Code</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-6">
          The vault code is the foundation of Shielded Vault's security guarantee. It is an 8-character alphanumeric string you choose and memorize. It seeds a PBKDF2 hash chain that generates all your one-time withdrawal credentials.
        </p>
        <div className="flex flex-col gap-3">
          {[
            { status: "NEVER", text: "Sent to any server or API" },
            { status: "NEVER", text: "Written to any database" },
            { status: "NEVER", text: "Visible on-chain in any form" },
            { status: "NEVER", text: "Derived from or related to your private key" },
            { status: "ALWAYS", text: "Derived and used entirely inside your browser", ok: true },
            { status: "ALWAYS", text: "Required to authorize any withdrawal from Shielded Vault", ok: true },
          ].map((row) => (
            <div key={row.text} className="flex items-center gap-4 border border-border bg-card px-4 py-3 text-sm">
              <span className={`font-['JetBrains_Mono'] text-xs font-bold shrink-0 w-16 ${row.ok ? "text-green-600 dark:text-green-500" : "text-red-500 dark:text-red-400"}`}>
                {row.status}
              </span>
              <span className="text-muted-foreground">{row.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Non-Custodial Guarantee</SectionTitle>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Signito cannot access, freeze, or confiscate user funds. There is no admin key over vault PDAs. All fund movement requires a cryptographic proof that only the user can construct.
        </p>
        <div className="border border-border bg-card p-5 font-['JetBrains_Mono'] text-xs">
          <div className="text-muted-foreground mb-3">Conditions required to drain a Shielded Vault simultaneously:</div>
          <div className="flex flex-wrap gap-2">
            <span className="border border-border px-3 py-1.5 text-foreground">private key</span>
            <span className="text-muted-foreground self-center">+</span>
            <span className="border border-primary px-3 py-1.5 text-primary">vault code</span>
            <span className="text-muted-foreground self-center">+</span>
            <span className="border border-border px-3 py-1.5 text-foreground">correct OTS chain depth</span>
          </div>
        </div>
      </div>

      <NextPage href="/quick-start" label="Quick Start" description="Set up your wallet and make your first shielded transaction" />
    </div>
  );
}
