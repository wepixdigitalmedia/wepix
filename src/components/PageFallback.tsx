/** Shown for the split second while a page's code downloads. Keeps the screen calm, no spinner flash. */
export function PageFallback() {
  return (
    <div className="min-h-[100svh] bg-background" aria-busy="true" aria-live="polite">
      <div className="h-16 md:h-[4.5rem] border-b border-border" />
      <div className="container pt-10 space-y-4 animate-pulse motion-reduce:animate-none">
        <div className="h-3 w-24 rounded bg-muted" />
        <div className="h-8 w-4/5 rounded bg-muted" />
        <div className="h-8 w-3/5 rounded bg-muted" />
        <div className="h-4 w-full rounded bg-muted mt-6" />
        <div className="h-4 w-11/12 rounded bg-muted" />
      </div>
      <span className="sr-only">Loading page</span>
    </div>
  );
}
