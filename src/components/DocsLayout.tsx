import { Link, useLocation } from "wouter";
import { ReactNode, useState, useEffect } from "react";
import { Menu, X, Sun, Moon, Github, ChevronRight, ExternalLink } from "lucide-react";
import signitoLogo from "@assets/signito-logo-nobg.png";

type NavItem = {
  href: string;
  label: string;
  indent?: boolean;
};
type NavGroup = {
  label: string;
  items: NavItem[];
};

const NAV_GROUPS: NavGroup[] = [
  {
    label: "Introduction",
    items: [
      { href: "/overview", label: "What is Signito" },
      { href: "/overview/features", label: "Core Features", indent: true },
      { href: "/overview/security", label: "Security Model", indent: true },
    ],
  },
  {
    label: "Get Started",
    items: [
      { href: "/quick-start", label: "Quick Start" },
      { href: "/quick-start/safevault", label: "Shielded Vault Guide", indent: true },
      { href: "/quick-start/stealthsend", label: "StealthSend Guide", indent: true },
      { href: "/quick-start/airsign", label: "AirSign Guide", indent: true },
    ],
  },
  {
    label: "Programs",
    items: [
      { href: "/programs", label: "Overview" },
      { href: "/programs/vault", label: "signito_vault", indent: true },
      { href: "/programs/zk", label: "signito_zk", indent: true },
      { href: "/programs/token", label: "signito_token", indent: true },
      { href: "/programs/pdas", label: "PDAs and Accounts", indent: true },
    ],
  },
  {
    label: "API Reference",
    items: [
      { href: "/api-reference", label: "Overview" },
      { href: "/api-reference/health", label: "Health and Status", indent: true },
      { href: "/api-reference/rpc", label: "RPC Proxy", indent: true },
      { href: "/api-reference/portfolio", label: "Portfolio", indent: true },
      { href: "/api-reference/relay", label: "Relay", indent: true },
      { href: "/api-reference/vault", label: "Vault", indent: true },
      { href: "/api-reference/stealth", label: "StealthSend", indent: true },
    ],
  },
  {
    label: "Integrate",
    items: [
      { href: "/integrate",       label: "Overview" },
      { href: "/integrate/sdk",   label: "TypeScript SDK", indent: true },
      { href: "/integrate/relay", label: "Relay API",      indent: true },
      { href: "/integrate/cpi",   label: "CPI",            indent: true },
    ],
  },
  {
    label: "Developer",
    items: [{ href: "/developer", label: "API Keys" }],
  },
  {
    label: "Support",
    items: [{ href: "/faq", label: "FAQ" }],
  },
];

function SidebarContent({
  location,
  onNavigate,
}: {
  location: string;
  onNavigate: () => void;
}) {
  return (
    <nav className="flex flex-col flex-1 py-4 overflow-y-auto">
      {NAV_GROUPS.map((group, i) => (
        <div key={group.label} className={i > 0 ? "border-t border-border mt-1 pt-4 mb-3" : "mb-3"}>
          <div className="px-5 mb-2">
            <span className="text-[11px] font-['Space_Grotesk'] font-bold text-foreground uppercase tracking-[0.14em]">
              {group.label}
            </span>
          </div>
          {group.items.map((item) => {
            const isActive =
              location === item.href ||
              (item.href === "/overview" && location === "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`flex items-center py-1.5 text-sm border-l-2 transition-colors ${
                  item.indent ? "pl-8 pr-5" : "pl-5 pr-5"
                } ${
                  isActive
                    ? "border-primary text-foreground font-semibold bg-primary/5"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      ))}

      <div className="mt-auto px-5 pt-4 border-t border-border flex flex-col gap-1">
        <a
          href="https://github.com/signitoprivacy"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-2 transition-colors font-['JetBrains_Mono'] py-1.5"
        >
          <Github size={12} />
          GitHub
          <ExternalLink size={10} className="ml-auto" />
        </a>
        <a
          href="/"
          className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-2 transition-colors font-['JetBrains_Mono'] py-1.5"
        >
          Launch App
          <ChevronRight size={10} className="ml-auto" />
        </a>
      </div>
    </nav>
  );
}

export function DocsLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("docs-theme") === "dark";
    }
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("docs-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    setMobileOpen(false);
    const mainEl = document.getElementById("docs-main");
    if (mainEl) mainEl.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-background text-foreground">
      {/* Header */}
      <header className="h-14 shrink-0 border-b border-border bg-background z-50 flex items-center px-4 gap-3">
        <a href="/" className="flex items-center gap-2 shrink-0 mr-2">
          <img src={signitoLogo} alt="Signito" className="w-7 h-7 object-contain" />
          <span className="font-['Space_Grotesk'] font-bold text-sm tracking-tight text-foreground">
            SIGNITO <span className="text-primary">DOCS</span>
          </span>
        </a>

        <div className="hidden md:flex flex-1 max-w-xs">
          <div className="w-full flex items-center gap-2 px-3 py-1.5 border border-border bg-muted text-muted-foreground text-sm cursor-default hover:border-primary/40 transition-colors">
            <span className="text-xs font-['JetBrains_Mono']">Search docs...</span>
            <span className="ml-auto flex items-center gap-0.5">
              <kbd className="text-[10px] border border-border px-1 py-0.5 font-['JetBrains_Mono'] bg-background">Ctrl</kbd>
              <kbd className="text-[10px] border border-border px-1 py-0.5 font-['JetBrains_Mono'] bg-background">K</kbd>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 ml-auto">
          <a
            href="https://github.com/signitoprivacy"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-muted-foreground hover:text-foreground transition-colors"
            title="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="/"
            className="hidden md:flex items-center gap-1.5 text-xs font-['JetBrains_Mono'] border border-border px-3 py-1.5 text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            Launch App
            <ChevronRight size={11} />
          </a>
          <button
            onClick={() => setDark(!dark)}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Toggle light/dark"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-muted-foreground hover:text-foreground"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Desktop sidebar */}
        <aside className="hidden lg:flex flex-col w-72 shrink-0 border-r border-border bg-sidebar overflow-hidden">
          <SidebarContent location={location} onNavigate={() => {}} />
        </aside>

        {/* Mobile overlay */}
        {mobileOpen && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <aside className="fixed top-14 bottom-0 left-0 w-72 z-50 bg-sidebar border-r border-border flex flex-col overflow-hidden lg:hidden">
              <SidebarContent
                location={location}
                onNavigate={() => setMobileOpen(false)}
              />
            </aside>
          </>
        )}

        {/* Main content */}
        <main id="docs-main" className="flex-1 overflow-y-auto bg-background">
          <div className="px-8 md:px-14 py-10 md:py-14 max-w-5xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
