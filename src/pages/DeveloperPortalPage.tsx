import { useState } from "react";
import { PageHeader, SectionTitle, Callout, CodeBlock } from "@/components/DocComponents";

type FormState = "idle" | "loading" | "success" | "already" | "error";

export default function DeveloperPortalPage() {
  const [wallet, setWallet]   = useState("");
  const [email, setEmail]     = useState("");
  const [state, setState]     = useState<FormState>("idle");
  const [errMsg, setErrMsg]   = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!wallet.trim()) return;
    setState("loading");
    setErrMsg("");
    try {
      const res = await fetch("/api/developer/register", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({
          wallet: wallet.trim(),
          ...(email.trim() ? { email: email.trim() } : {}),
        }),
      });
      const data = await res.json() as { status?: string; message?: string; error?: string };
      if (res.ok) {
        setState(data.message === "Already registered" ? "already" : "success");
      } else {
        setState("error");
        setErrMsg(data.error ?? "Registration failed");
      }
    } catch {
      setState("error");
      setErrMsg("Network error. Please try again.");
    }
  }

  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Developer"
        title="Developer API"
        subtitle="Get programmatic access to Signito infrastructure. Shield transactions, send privately, and issue AirSign vouchers from your own application."
      />

      <Callout type="info">
        API key activation requires 100,000 SGNT tokens per year. SGNT launches on pump.fun shortly. Early access registration is open now and your spot is reserved at the current rate.
      </Callout>

      <div>
        <SectionTitle>What you get</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            {
              title: "Full API access",
              body:  "All /api/* endpoints: vault, relay, stealth, portfolio, RPC proxy. One key covers everything.",
            },
            {
              title: "Higher rate limits",
              body:  "Developer keys receive dedicated throughput with no shared-pool throttling applied to public traffic.",
            },
            {
              title: "Relay access",
              body:  "Submit burn_and_queue and receive payout confirmations via the Signito relay. No relay infrastructure to run.",
            },
            {
              title: "Attribution",
              body:  "Requests tagged with your API key are tracked in your developer dashboard for usage monitoring.",
            },
          ].map((f) => (
            <div key={f.title} className="border border-border bg-card p-4 flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-foreground font-['Space_Grotesk']">{f.title}</span>
              <p className="text-xs text-muted-foreground leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Pricing</SectionTitle>
        <div className="border border-border overflow-hidden">
          {[
            ["Rate",        "100,000 SGNT per year"],
            ["Coverage",    "All Signito API endpoints"],
            ["Expiry",      "365 days from activation date"],
            ["Renewal",     "Same rate at renewal. No price lock."],
            ["Keys per wallet", "One active key per wallet address"],
          ].map(([k, v], i, arr) => (
            <div
              key={k}
              className={`flex gap-4 px-5 py-3 text-sm ${i < arr.length - 1 ? "border-b border-border" : ""}`}
            >
              <span className="text-muted-foreground font-['JetBrains_Mono'] text-xs shrink-0 w-36">{k}</span>
              <span className="text-foreground text-xs">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Register for early access</SectionTitle>
        <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
          Submit your Solana wallet address below. When SGNT launches, registered wallets will be notified first and can activate immediately by sending 100,000 SGNT to the treasury address.
        </p>

        {state === "success" && (
          <div className="border border-primary bg-primary/5 px-5 py-4 mb-5">
            <p className="text-sm font-semibold text-foreground mb-1">Registered</p>
            <p className="text-xs text-muted-foreground">
              Your wallet is on the early access list. You will be notified when SGNT launches and activation opens.
            </p>
          </div>
        )}

        {state === "already" && (
          <div className="border border-border bg-muted/30 px-5 py-4 mb-5">
            <p className="text-sm font-semibold text-foreground mb-1">Already registered</p>
            <p className="text-xs text-muted-foreground">
              This wallet is already on the early access list. No action needed.
            </p>
          </div>
        )}

        {state !== "success" && state !== "already" && (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-lg">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-foreground font-['JetBrains_Mono'] uppercase tracking-wide">
                Solana wallet address
              </label>
              <input
                type="text"
                value={wallet}
                onChange={(e) => setWallet(e.target.value)}
                placeholder="Enter your public key (base58)"
                className="border border-border bg-background text-foreground text-sm px-3 py-2 font-['JetBrains_Mono'] placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                required
                minLength={32}
                maxLength={44}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-foreground font-['JetBrains_Mono'] uppercase tracking-wide">
                Email (optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="For launch notification"
                className="border border-border bg-background text-foreground text-sm px-3 py-2 font-['JetBrains_Mono'] placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            {state === "error" && (
              <p className="text-xs text-red-500 font-['JetBrains_Mono']">{errMsg}</p>
            )}

            <button
              type="submit"
              disabled={state === "loading" || !wallet.trim()}
              className="self-start bg-primary text-white text-xs font-bold font-['Space_Grotesk'] uppercase tracking-wide px-5 py-2.5 hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {state === "loading" ? "Submitting..." : "Register for Early Access"}
            </button>
          </form>
        )}
      </div>

      <div>
        <SectionTitle>How to use your API key</SectionTitle>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
          Once your key is active, include it in every request as a header. The key format is <code className="font-['JetBrains_Mono'] text-xs bg-muted px-1">sk_</code> followed by a 32-character random string.
        </p>
        <CodeBlock>{`// Include in every API request
const res = await fetch("https://signito.org/api/vault/open", {
  method:  "POST",
  headers: {
    "Content-Type":   "application/json",
    "X-Signito-Key":  "sk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  },
  body: JSON.stringify({ wallet: userWallet }),
});`}</CodeBlock>

        <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
          Requests without a valid key are rate-limited to the public tier. Requests with an expired or revoked key receive a <code className="font-['JetBrains_Mono'] text-xs bg-muted px-1">401 Unauthorized</code> response.
        </p>
      </div>

      <Callout type="tip">
        Keep your API key private. Do not commit it to version control or expose it in client-side code. Route all Signito API calls through your own backend and attach the key server-side.
      </Callout>
    </div>
  );
}
