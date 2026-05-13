import { Link, useLocation } from "wouter";
import { ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import signitoLogo from "@assets/signito-logo-nobg.png";

const NAV_ITEMS = [
  { href: "/overview", label: "Overview" },
  { href: "/quick-start", label: "Quick Start" },
  { href: "/programs", label: "Programs" },
  { href: "/api-reference", label: "API Reference" },
  { href: "/faq", label: "FAQ" },
];

export function DocsLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 border-b border-border bg-background z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-1">
          <img src={signitoLogo} alt="Signito" className="w-10 h-10 object-contain" />
          <span className="font-heading font-bold tracking-tight">SIGNITO DOCS</span>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-muted-foreground hover:text-foreground">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 border-r border-border bg-sidebar transition-transform duration-200 ease-in-out lg:translate-x-0 ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"} flex flex-col pt-16 lg:pt-0`}>
        <div className="hidden lg:flex h-20 items-center px-6 border-b border-border gap-1">
          <img src={signitoLogo} alt="Signito" className="w-10 h-10 object-contain" />
          <span className="font-heading font-bold tracking-tight">SIGNITO DOCS</span>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 flex flex-col gap-1 px-4">
          <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4 px-3">Documentation</div>
          {NAV_ITEMS.map((item) => {
            const isActive = location === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 text-sm transition-colors border-l-2 ${
                  isActive
                    ? "border-primary text-foreground font-medium bg-white/5"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <a
            href="/"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-2"
          >
            ← Back to App
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:pl-64 pt-16 lg:pt-0">
        <div className="max-w-[800px] mx-auto px-6 py-10 lg:py-16">
          {children}
        </div>
      </main>
    </div>
  );
}
