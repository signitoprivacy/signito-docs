import { PageHeader, NextPage } from "@/components/DocComponents";
import { Link } from "wouter";

export default function OverviewPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Introduction"
        title="What is Signito"
        subtitle="Signito is a non-custodial transaction privacy protocol on Solana and Base. It shields assets, severs the link between senders and receivers, and lets you sign vouchers offline without ever exposing your wallet identity."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            tag: "01 / Shielded Vault",
            title: "OTS Protocol Vault",
            body: "Shield SPL tokens behind a PBKDF2 hash chain. Every withdrawal consumes one one-time signature. A compromised private key alone cannot move funds.",
            href: "/quick-start/safevault",
          },
          {
            tag: "02 / StealthSend",
            title: "ZK Privacy Transfer",
            body: "Deposit into a shared pool and withdraw to any wallet using a Groth16 proof generated in-browser. No on-chain link between sender and receiver.",
            href: "/quick-start/stealthsend",
          },
          {
            tag: "03 / AirSign",
            title: "Offline Voucher Signing",
            body: "Create Ed25519-signed token vouchers and deliver them via QR code. The recipient claims on-chain when ready. The sender does not need to be present.",
            href: "/quick-start/airsign",
          },
        ].map((f) => (
          <a
            key={f.tag}
            href={f.href}
            className="border border-border bg-card p-6 flex flex-col gap-3 hover:border-primary transition-colors group"
          >
            <div className="text-xs font-['JetBrains_Mono'] text-primary uppercase tracking-widest">
              {f.tag}
            </div>
            <h3 className="font-['Space_Grotesk'] text-lg font-bold text-foreground group-hover:text-primary transition-colors">
              {f.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed flex-1">
              {f.body}
            </p>
            <div className="text-xs font-['JetBrains_Mono'] text-primary mt-1">
              Read guide →
            </div>
          </a>
        ))}
      </div>

      <div>
        <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-foreground border-b border-border pb-3 mb-6">
          Architecture Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              label: "Client",
              points: [
                "PBKDF2 hash chain derivation (in-browser, never transmitted)",
                "Groth16 proof generation via snarkjs",
                "Ed25519 voucher signing for AirSign",
                "Vault code never leaves the browser",
              ],
            },
            {
              label: "SignitoRelay",
              points: [
                "OTS chain tip storage and SHA-256 verification",
                "Gasless transaction relay (acts as fee payer)",
                "RPC proxy keeps Helius API key server-side",
                "Rate limit: 10 relayed TX per wallet per hour",
                "0.15% protocol fee deducted on-chain per withdrawal",
              ],
            },
            {
              label: "On-Chain Programs",
              points: [
                "signito_vault: OTS vault program",
                "signito_zk: Groth16 privacy pool",
                "signito_token: sToken (SPL Token-2022 NonTransferable)",
                "All PDAs are program-owned and non-custodial",
              ],
            },
            {
              label: "Privacy Guarantees",
              points: [
                "No IP logging for relay operations",
                "No link between depositor and withdrawer",
                "Zero server-side knowledge of vault code",
                "private_send instruction has NO owner wallet in accounts",
              ],
            },
          ].map((box) => (
            <div key={box.label} className="border border-border bg-card p-5">
              <div className="text-xs font-['JetBrains_Mono'] text-primary uppercase tracking-widest mb-3">
                {box.label}
              </div>
              <ul className="flex flex-col gap-2">
                {box.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-primary mt-0.5 shrink-0">-</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-l-4 border-primary bg-primary/5 pl-5 py-4 pr-5">
        <div className="text-xs font-['JetBrains_Mono'] text-primary uppercase tracking-widest mb-2">
          Current Status
        </div>
        <h3 className="font-['Space_Grotesk'] font-bold text-foreground mb-2">
          Live on Solana Mainnet and Base Mainnet.
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          The Solana program is deployed on mainnet, OtterSec verified, and open source. The Base chain contracts (ShieldedETH and SignitoPool v2.1.0) are deployed and source-verified on Base mainnet. Full shield, unshield, ZK-send, and vault code change tests have been confirmed on both chains with real on-chain transactions.
        </p>
      </div>

      <div>
        <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-foreground border-b border-border pb-3 mb-6">
          Chain Roadmap
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              status: "LIVE",
              chain: "Solana Mainnet",
              detail: "Full SafeVault, StealthSend, and AirSign. OtterSec verified. Program ID: HyciDEYB9hXdmmLMexTHv2QYDaJmuZr1AF7sipBbVLLH",
            },
            {
              status: "LIVE",
              chain: "Base Mainnet",
              detail: "SafeVault OTS vault live on Base mainnet. SignitoPool v2.1.0 (0x949AFBF896b161b5d1E40FD77a4d32D0e427685d) and ShieldedETH sETH (0x78decA117eC6DAD3384E7a574F300edef5434688) deployed and source-verified on Basescan.",
            },
            {
              status: "PLANNED",
              chain: "Ethereum, BNB Chain, and more",
              detail: "EVM-compatible chains share the same SignitoPool contract architecture. Deployments to Ethereum mainnet, BNB Chain, and other EVM networks are on the roadmap.",
            },
          ].map((row) => (
            <div key={row.chain} className="border border-border bg-card p-5 flex flex-col gap-3">
              <div className={`text-xs font-['JetBrains_Mono'] uppercase tracking-widest ${row.status === "LIVE" ? "text-primary" : row.status === "TESTNET" ? "text-yellow-600" : "text-muted-foreground"}`}>
                {row.status}
              </div>
              <div className="font-['Space_Grotesk'] font-bold text-foreground text-base">
                {row.chain}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                {row.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      <NextPage
        href="/overview/features"
        label="Core Features"
        description="Deep dive into Shielded Vault, StealthSend, and AirSign"
      />
    </div>
  );
}
