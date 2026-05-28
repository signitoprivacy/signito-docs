import { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

export function Breadcrumb({ label }: { label: string }) {
  return (
    <p className="text-primary font-['JetBrains_Mono'] text-xs uppercase tracking-widest mb-3">
      {label}
    </p>
  );
}

export function PageHeader({
  breadcrumb,
  title,
  subtitle,
}: {
  breadcrumb: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-10">
      <Breadcrumb label={breadcrumb} />
      <h1 className="font-['Space_Grotesk'] text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
        {title}
      </h1>
      {subtitle && (
        <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-foreground border-b border-border pb-3 mb-6">
      {children}
    </h2>
  );
}

export function SubTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-['Space_Grotesk'] text-lg font-bold text-foreground mb-3">
      {children}
    </h3>
  );
}

export function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="bg-muted border border-border p-4 font-['JetBrains_Mono'] text-xs text-foreground overflow-x-auto leading-relaxed">
      {children}
    </pre>
  );
}

export function Callout({
  type,
  children,
}: {
  type: "warning" | "info" | "tip";
  children: ReactNode;
}) {
  const styles = {
    warning: "border-red-500 bg-red-500/5",
    info: "border-primary bg-primary/5",
    tip: "border-green-500 bg-green-500/5",
  };
  const labelStyles = {
    warning: "text-red-600 dark:text-red-400",
    info: "text-primary",
    tip: "text-green-700 dark:text-green-400",
  };
  const labels = { warning: "WARNING", info: "NOTE", tip: "TIP" };
  return (
    <div className={`border-l-4 pl-4 py-3 pr-4 ${styles[type]}`}>
      <div
        className={`text-[10px] font-['JetBrains_Mono'] font-bold tracking-widest mb-1 ${labelStyles[type]}`}
      >
        {labels[type]}
      </div>
      <div className="text-sm leading-relaxed text-foreground">{children}</div>
    </div>
  );
}

export function StepCard({
  n,
  title,
  children,
}: {
  n: number | string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="border border-border bg-card p-5 flex gap-4">
      <div className="shrink-0 w-8 h-8 border border-primary flex items-center justify-center text-primary font-['JetBrains_Mono'] text-xs font-bold">
        {String(n).padStart(2, "0")}
      </div>
      <div className="flex-1">
        <h3 className="font-['Space_Grotesk'] font-bold text-foreground mb-2">
          {title}
        </h3>
        <div className="text-sm text-muted-foreground leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

export function NextPage({
  href,
  label,
  description,
}: {
  href: string;
  label: string;
  description?: string;
}) {
  return (
    <div className="mt-12 pt-6 border-t border-border">
      <div className="text-xs font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-3">
        Next
      </div>
      <a
        href={href}
        className="group flex items-center justify-between border border-border bg-card p-5 hover:border-primary transition-colors"
      >
        <div>
          <div className="font-['Space_Grotesk'] font-bold text-foreground group-hover:text-primary transition-colors">
            {label}
          </div>
          {description && (
            <div className="text-xs text-muted-foreground mt-0.5">
              {description}
            </div>
          )}
        </div>
        <ChevronRight
          size={18}
          className="text-muted-foreground group-hover:text-primary transition-colors"
        />
      </a>
    </div>
  );
}

export function EndpointBlock({
  method,
  path,
  description,
  request,
  response,
  notes,
}: {
  method: "GET" | "POST";
  path: string;
  description: string;
  request?: string;
  response?: string;
  notes?: string;
}) {
  return (
    <div className="border border-border overflow-hidden mb-5">
      <div className="flex items-center gap-3 px-4 py-3 bg-muted border-b border-border">
        <span
          className={`shrink-0 px-2 py-0.5 text-[10px] uppercase font-['JetBrains_Mono'] font-bold border ${
            method === "GET"
              ? "border-green-500/40 bg-green-500/10 text-green-600 dark:text-green-400"
              : "border-orange-500/40 bg-orange-500/10 text-[#FF6B00]"
          }`}
        >
          {method}
        </span>
        <code className="font-['JetBrains_Mono'] text-sm text-foreground">
          {path}
        </code>
      </div>
      <div className="p-5 bg-card flex flex-col gap-4">
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>
        {notes && (
          <div className="border-l-4 border-primary pl-4 py-2 bg-primary/5 text-sm text-muted-foreground leading-relaxed">
            {notes}
          </div>
        )}
        {request && (
          <div>
            <div className="text-[10px] font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-2">
              Request Body
            </div>
            <pre className="bg-muted border border-border p-4 font-['JetBrains_Mono'] text-xs text-foreground overflow-x-auto leading-relaxed">
              {request}
            </pre>
          </div>
        )}
        {response && (
          <div>
            <div className="text-[10px] font-['JetBrains_Mono'] text-muted-foreground uppercase tracking-widest mb-2">
              Example Response
            </div>
            <pre className="bg-muted border border-border p-4 font-['JetBrains_Mono'] text-xs text-foreground overflow-x-auto leading-relaxed">
              {response}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
