import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const FAQS = [
  {
    question: "Is Signito custodial?",
    answer: "No, it is fully non-custodial. You always control your keys."
  },
  {
    question: "What is a vault code?",
    answer: "A short alphanumeric code used by the OTS Protocol to derive your one-time signatures locally. It acts as the entropy seed for your hash chain and never leaves your browser. Keep it safe, there is no recovery mechanism."
  },
  {
    question: "What happens if I lose my vault code?",
    answer: "You cannot access your shielded funds. There is no recovery mechanism, this is by design. Write your vault code down and store it somewhere safe before shielding any funds."
  },
  {
    question: "Is Signito audited?",
    answer: "The protocol is in active development. An independent audit will be completed before the Signito programs are deployed to Mainnet."
  },
  {
    question: "What wallets are supported?",
    answer: "Phantom, Solflare, and Backpack on Solana."
  },
  {
    question: "What is the Crack Challenge?",
    answer: "A public security test where we share the private key of a funded vault. If the OTS Protocol system is secure, nobody can move the funds without knowing the vault code."
  },
  {
    question: "Can I use Signito on Mainnet?",
    answer: "The Signito API, relay infrastructure, and vault registration are operational. On-chain shield/unshield execution requires the Signito programs to be deployed to Mainnet, which is pending audit."
  },
  {
    question: "What is AirSign?",
    answer: "An offline-first voucher signing system using Ed25519 signatures. Create QR vouchers that can be claimed on-chain without the sender being online."
  }
];

export default function FaqPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-8"
    >
      <div>
        <div className="text-primary font-mono text-sm mb-4">FREQUENTLY ASKED QUESTIONS</div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-6">FAQ</h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          Common questions about the Signito protocol and its features.
        </p>
      </div>

      <div className="mt-4 border border-border bg-card">
        <Accordion type="single" collapsible className="w-full">
          {FAQS.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-b border-border last:border-0 px-6">
              <AccordionTrigger className="text-lg font-heading hover:no-underline py-6 data-[state=open]:text-primary">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </motion.div>
  );
}
