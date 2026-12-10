import { ArrowUpRight, Wrench } from 'lucide-react';
import { resolveTool } from '@/lib/tools';

interface ToolLinkProps {
  readonly app: string;
  readonly tool: string;
  readonly label: string;
}

/** A card link to a free oriz.in tool that runs on the device. */
export function ToolLink({ app, tool, label }: ToolLinkProps) {
  const target = resolveTool(app, tool);
  return (
    <a
      href={target.href}
      className="not-prose my-3 flex items-center gap-3 rounded-lg border bg-card p-3 text-sm text-card-foreground no-underline transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
        <Wrench className="size-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-medium">{label}</span>
        <span className="block text-xs text-muted-foreground">
          Free {target.appTitle.toLowerCase()} on oriz.in
        </span>
      </span>
      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
    </a>
  );
}
