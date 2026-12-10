'use client';

// Mermaid diagram: the static HTML shows the diagram source; mermaid loads only when the diagram scrolls
// near the viewport and replaces it with an SVG (securityLevel "strict").
import { useEffect, useId, useRef, useState } from 'react';

interface MermaidProps {
  readonly chart: string;
}

export function Mermaid({ chart }: MermaidProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const rawId = useId();
  const id = `mermaid-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let cancelled = false;
    const render = async () => {
      try {
        const mermaid = (await import('mermaid')).default;
        const dark = document.documentElement.classList.contains('dark');
        mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: dark ? 'dark' : 'default' });
        const result = await mermaid.render(id, chart);
        if (!cancelled) setSvg(result.svg);
      } catch (cause) {
        if (!cancelled) setError(cause instanceof Error ? cause.message : String(cause));
      }
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void render();
        }
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(element);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [chart, id]);

  return (
    <div ref={ref} className="not-prose my-8 overflow-x-auto rounded-lg border bg-card p-4">
      {svg ? (
        <div
          className="flex justify-center [&_svg]:h-auto [&_svg]:max-w-full"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: mermaid output with securityLevel strict, from our own build-time content
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <>
          <p className="mb-2 text-xs text-muted-foreground">
            {error ? `The diagram could not render (${error}). Its text form:` : 'Diagram (loading):'}
          </p>
          <pre className="overflow-x-auto text-xs leading-relaxed">
            <code>{chart}</code>
          </pre>
        </>
      )}
    </div>
  );
}
