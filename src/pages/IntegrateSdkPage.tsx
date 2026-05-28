import { PageHeader, SectionTitle, SubTitle, CodeBlock, Callout, StepCard, NextPage } from "@/components/DocComponents";

export default function IntegrateSdkPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        breadcrumb="Integrate"
        title="TypeScript SDK"
        subtitle="Call Signito program instructions from your JavaScript or TypeScript application using Anchor and the Solana web3.js library."
      />

      <Callout type="info">
        You do not need a special SDK package. Signito uses standard Anchor conventions. All you need is the program IDL from GitHub and two npm packages.
      </Callout>

      <div>
        <SectionTitle>Prerequisites</SectionTitle>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          Before you start, make sure you have:
        </p>
        <div className="flex flex-col gap-2">
          {[
            "Node.js 18 or later",
            "A Solana wallet in your app (Phantom, Backpack, or any wallet that supports the Solana Wallet Adapter)",
            "Access to a Solana RPC endpoint (you can proxy through the Signito RPC endpoint at /api/rpc/proxy to avoid exposing your own API key)",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
              <span className="text-primary font-['JetBrains_Mono'] text-xs shrink-0">{String(i + 1).padStart(2, "0")}.</span>
              {item}
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Step 1: Install dependencies</SectionTitle>
        <CodeBlock>{`npm install @coral-xyz/anchor @solana/web3.js @solana/spl-token`}</CodeBlock>
        <p className="text-muted-foreground text-xs mt-3 font-['JetBrains_Mono']">
          Or with yarn: <code>yarn add @coral-xyz/anchor @solana/web3.js @solana/spl-token</code>
        </p>
      </div>

      <div>
        <SectionTitle>Step 2: Get the IDL</SectionTitle>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          The IDL (Interface Definition Language) file describes all instructions, accounts, and argument types for the Signito program. Download it from the GitHub repository and place it in your project.
        </p>
        <CodeBlock>{`# Download the IDL
curl -o signito_vault.json \\
  https://raw.githubusercontent.com/signitoprivacy/signito-vault/main/target/idl/signito_vault.json`}</CodeBlock>
        <p className="text-muted-foreground text-xs mt-3 leading-relaxed">
          Place the file at <code className="font-['JetBrains_Mono'] bg-muted px-1">src/idl/signito_vault.json</code> or anywhere in your project. You will import it in the next step.
        </p>
      </div>

      <div>
        <SectionTitle>Step 3: Initialize the provider and program</SectionTitle>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          This is the setup code you will reuse across all instruction calls. It connects to Solana and loads the program using the IDL.
        </p>
        <CodeBlock>{`import { Connection, PublicKey } from "@solana/web3.js";
import { AnchorProvider, Program, Idl } from "@coral-xyz/anchor";
import idl from "./idl/signito_vault.json";

const PROGRAM_ID = new PublicKey("HyciDEYB9hXdmmLMexTHv2QYDaJmuZr1AF7sipBbVLLH");

// Use your own RPC or proxy through Signito
const connection = new Connection("https://api.mainnet-beta.solana.com");

// wallet comes from your wallet adapter (e.g. useWallet() in React)
function getProgram(wallet: any) {
  const provider = new AnchorProvider(connection, wallet, {
    commitment: "confirmed",
  });
  return new Program(idl as Idl, PROGRAM_ID, provider);
}`}</CodeBlock>
      </div>

      <div>
        <SectionTitle>Step 4: Derive PDAs</SectionTitle>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          PDAs (Program Derived Addresses) are on-chain accounts controlled by the program. You need to derive these addresses before calling most instructions.
        </p>
        <CodeBlock>{`import { PublicKey } from "@solana/web3.js";

const PROGRAM_ID = new PublicKey("HyciDEYB9hXdmmLMexTHv2QYDaJmuZr1AF7sipBbVLLH");

// The shared liquidity pool. Same address for all users.
const [poolPda] = PublicKey.findProgramAddressSync(
  [Buffer.from("pool")],
  PROGRAM_ID
);
// Result: 2vtb8aKBF1LjMoKBY8ihtFLnB9wfcwSXNw6kTRSNgi6L

// The user state PDA. Derived from the user's sSOL token account address.
// stokenAtaPubkey is the address of the user's sSOL associated token account.
const [userState] = PublicKey.findProgramAddressSync(
  [Buffer.from("user_state"), stokenAtaPubkey.toBuffer()],
  PROGRAM_ID
);`}</CodeBlock>
        <Callout type="info">
          The UserState PDA is derived from the sSOL token account, not the wallet address. This is intentional: it means the user's on-chain position cannot be linked back to their wallet public key, preserving privacy.
        </Callout>
      </div>

      <div>
        <SectionTitle>Step 5: Shield SOL (first deposit)</SectionTitle>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          Shielding deposits SOL into the shared pool and mints sSOL to the user. On the first shield, the program creates a new UserState PDA and OTS chain for the user. The user must set a vault code on the first deposit. They will need this vault code to unshield later.
        </p>
        <CodeBlock>{`import { BN } from "@coral-xyz/anchor";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";

// amount: how much SOL to shield (in lamports)
// chainTip: SHA-256 hash of the OTS chain root (derive this client-side)
// chainDepth: number of OTS steps (recommended: 32)
async function shieldSol(
  program: Program,
  wallet: PublicKey,
  amountSol: number,
  chainTip: Uint8Array, // 32 bytes
  chainDepth: number
) {
  const amountLamports = new BN(amountSol * LAMPORTS_PER_SOL);

  const tx = await program.methods
    .shield({
      amount: amountLamports,
      chainTip: Array.from(chainTip), // convert to number[]
      chainDepth,
    })
    .accounts({
      // Anchor resolves most accounts automatically from the IDL.
      // Pass the wallet public key as the signer.
      owner: wallet,
    })
    .rpc();

  console.log("Shield transaction:", tx);
  return tx;
}`}</CodeBlock>
        <Callout type="warning">
          The vault code is never sent to any server or stored on-chain. It is a secret the user must remember. Your app should clearly instruct users to save their vault code. If they lose it, the shielded funds cannot be recovered.
        </Callout>
      </div>

      <div>
        <SectionTitle>Step 6: Add more SOL (top up)</SectionTitle>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          If a user already has an active vault and wants to deposit more SOL, use the <code className="font-['JetBrains_Mono'] text-xs bg-muted px-1">deposit</code> instruction instead of <code className="font-['JetBrains_Mono'] text-xs bg-muted px-1">shield</code>. The vault code and OTS chain remain unchanged.
        </p>
        <CodeBlock>{`async function depositMore(
  program: Program,
  wallet: PublicKey,
  amountSol: number
) {
  const amountLamports = new BN(amountSol * LAMPORTS_PER_SOL);

  const tx = await program.methods
    .deposit({ amount: amountLamports })
    .accounts({ owner: wallet })
    .rpc();

  console.log("Deposit transaction:", tx);
  return tx;
}`}</CodeBlock>
      </div>

      <div>
        <SectionTitle>Step 7: Refresh the OTS chain</SectionTitle>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          The OTS chain has a finite depth (default 32). Each unshield consumes one step. When the chain depth reaches zero, the user cannot unshield until they refresh the chain. Refreshing requires the current vault code, which proves ownership.
        </p>
        <CodeBlock>{`async function refreshOts(
  program: Program,
  wallet: PublicKey,
  newChainTip: Uint8Array, // 32 bytes: new SHA-256 chain root
  newChainDepth: number    // reset depth, e.g. 32
) {
  const tx = await program.methods
    .refreshOts({
      newTip: Array.from(newChainTip),
      newDepth: newChainDepth,
    })
    .accounts({ owner: wallet })
    .rpc();

  console.log("OTS chain refreshed:", tx);
  return tx;
}`}</CodeBlock>
      </div>

      <div>
        <SectionTitle>Step 8: Handle sSOL in your frontend</SectionTitle>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          After shielding, the user receives sSOL (Shielded SOL). This is a Token-2022 token with the NonTransferable extension. Here is what you need to know when displaying it in your app:
        </p>
        <div className="flex flex-col gap-3">
          {[
            {
              title: "sSOL cannot be transferred",
              body: "It is bound to the wallet that received it. You cannot send sSOL between wallets. Only the Signito program can move it.",
            },
            {
              title: "Wallets may hide sSOL as spam",
              body: "Because sSOL is NonTransferable, Phantom and other wallets may automatically hide it. Tell your users to search for it manually using the contract address: B6CmtJ8VUeWYwqK8jnEBQGZVweBqBtNxdKBG8n2p4yLw",
            },
            {
              title: "Read the balance on-chain",
              body: "Use getTokenAccountBalance() from @solana/web3.js with the user's sSOL associated token account address.",
            },
          ].map((item) => (
            <div key={item.title} className="border border-border bg-card p-4">
              <h4 className="font-['Space_Grotesk'] font-bold text-sm text-foreground mb-1">{item.title}</h4>
              <p className="text-muted-foreground text-xs leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <CodeBlock>{`import { getAssociatedTokenAddress } from "@solana/spl-token";
import { TOKEN_2022_PROGRAM_ID } from "@solana/spl-token";

const SSOL_MINT = new PublicKey("B6CmtJ8VUeWYwqK8jnEBQGZVweBqBtNxdKBG8n2p4yLw");

// Get the user's sSOL token account address
const stokenAta = await getAssociatedTokenAddress(
  SSOL_MINT,
  walletPublicKey,
  false,
  TOKEN_2022_PROGRAM_ID
);

// Read the balance
const balance = await connection.getTokenAccountBalance(stokenAta);
console.log("sSOL balance:", balance.value.uiAmount);`}</CodeBlock>
        </div>
      </div>

      <NextPage href="/integrate/relay" label="Relay API" description="How to complete a StealthSend using the Signito relay" />
    </div>
  );
}
