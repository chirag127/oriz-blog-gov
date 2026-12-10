import { CircleAlert, Info, Lightbulb, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';

type CalloutType = 'info' | 'warning' | 'danger' | 'tip';

const STYLES: Record<CalloutType, { box: string; icon: typeof Info }> = {
  info: { box: 'border-sky-600/40 bg-sky-50 dark:bg-sky-950/40', icon: Info },
  warning: { box: 'border-amber-600/50 bg-amber-50 dark:bg-amber-950/40', icon: TriangleAlert },
  danger: { box: 'border-red-600/50 bg-red-50 dark:bg-red-950/40', icon: CircleAlert },
  tip: { box: 'border-emerald-600/40 bg-emerald-50 dark:bg-emerald-950/40', icon: Lightbulb },
};

interface CalloutProps {
  readonly type?: string;
  readonly title?: string;
  readonly children?: ReactNode;
}

export function Callout({ type = 'info', title, children }: CalloutProps) {
  const style = STYLES[(type in STYLES ? type : 'info') as CalloutType];
  const Icon = style.icon;
  return (
    <aside className={`not-prose my-6 rounded-lg border-l-4 p-4 text-sm leading-relaxed ${style.box}`}>
      <div className="flex gap-3">
        <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <div className="min-w-0 space-y-2 [&_a]:font-medium [&_a]:underline [&_p]:m-0 [&_ul]:list-disc [&_ul]:pl-5">
          {title ? <p className="font-semibold">{title}</p> : null}
          {children}
        </div>
      </div>
    </aside>
  );
}
