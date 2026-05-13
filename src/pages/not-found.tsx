export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <p className="font-mono text-primary text-xs tracking-widest uppercase">404</p>
      <h1 className="font-heading text-2xl font-bold">Page Not Found</h1>
      <p className="text-muted-foreground text-sm">This documentation page does not exist.</p>
      <a href="/docs/" className="text-sm text-primary underline underline-offset-4 hover:opacity-80 transition-opacity">
        Back to Docs
      </a>
    </div>
  );
}
