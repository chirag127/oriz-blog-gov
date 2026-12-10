'use client';

// Lazy chart: the static HTML has the title, a data table and the source. recharts loads only when the
// chart scrolls near the viewport, so it never counts toward the first-load JS budget.
import { useEffect, useId, useRef, useState } from 'react';

type Recharts = typeof import('recharts');

interface Series {
  readonly key: string;
  readonly label: string;
}

interface ChartProps {
  readonly type?: string;
  readonly title: string;
  readonly xKey: string;
  readonly series: readonly Series[];
  readonly data: readonly Record<string, string | number>[];
  readonly source?: string;
}

const COLORS = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)'];
const NUMBER = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });

function format(value: unknown): string {
  return typeof value === 'number' ? NUMBER.format(value) : String(value ?? '');
}

export function Chart({ type = 'bar', title, xKey, series, data, source }: ChartProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [lib, setLib] = useState<Recharts | null>(null);
  const [failed, setFailed] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let cancelled = false;
    const load = () => {
      import('recharts').then(
        (mod) => {
          if (!cancelled) setLib(mod);
        },
        () => {
          if (!cancelled) setFailed(true);
        },
      );
    };
    if (typeof IntersectionObserver !== 'function') {
      load();
      return () => {
        cancelled = true;
      };
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          load();
        }
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(element);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  const renderChart = () => {
    if (!lib) return null;
    const {
      ResponsiveContainer,
      BarChart,
      LineChart,
      Bar,
      Line,
      XAxis,
      YAxis,
      Tooltip,
      Legend,
      CartesianGrid,
    } = lib;
    const rows = data as Record<string, string | number>[];
    // A series far smaller than the largest one (under 1/20) would be invisible on a shared axis,
    // so it gets its own right-hand axis.
    const maxOf = (key: string) => Math.max(0, ...rows.map((row) => Number(row[key]) || 0));
    const overall = Math.max(0, ...series.map((item) => maxOf(item.key)));
    const secondary = new Set(
      series.filter((item) => overall > 0 && maxOf(item.key) * 20 < overall).map((item) => item.key),
    );
    const axisOf = (key: string) => (secondary.has(key) ? 'right' : 'left');
    const tick = { fill: 'var(--muted-foreground)', fontSize: 12 };
    const common = (
      <>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey={xKey} tick={tick} />
        <YAxis yAxisId="left" tickFormatter={format} tick={tick} width={72} />
        {secondary.size > 0 ? (
          <YAxis yAxisId="right" orientation="right" tickFormatter={format} tick={tick} width={56} />
        ) : null}
        <Tooltip
          formatter={(value) => format(value)}
          contentStyle={{
            background: 'var(--popover)',
            border: '1px solid var(--border)',
            color: 'var(--popover-foreground)',
            borderRadius: 8,
          }}
        />
        <Legend />
      </>
    );
    return (
      <ResponsiveContainer width="100%" height={300}>
        {type === 'line' ? (
          <LineChart data={rows} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
            {common}
            {series.map((item, index) => (
              <Line
                key={item.key}
                type="monotone"
                yAxisId={axisOf(item.key)}
                dataKey={item.key}
                name={item.label}
                stroke={COLORS[index % COLORS.length]}
                strokeWidth={2}
              />
            ))}
          </LineChart>
        ) : (
          <BarChart data={rows} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
            {common}
            {series.map((item, index) => (
              <Bar
                key={item.key}
                yAxisId={axisOf(item.key)}
                dataKey={item.key}
                name={item.label}
                fill={COLORS[index % COLORS.length]}
                radius={[4, 4, 0, 0]}
              />
            ))}
          </BarChart>
        )}
      </ResponsiveContainer>
    );
  };

  return (
    <figure
      className="not-prose my-8 rounded-lg border bg-card p-4 text-card-foreground"
      aria-labelledby={titleId}
    >
      <figcaption id={titleId} className="text-sm font-semibold">
        {title}
      </figcaption>
      <div
        ref={ref}
        className="mt-3 min-h-[300px]"
        role="img"
        aria-label={`Chart: ${title}. The data table follows.`}
      >
        {renderChart()}
        {!lib && !failed ? (
          <p className="pt-24 text-center text-sm text-muted-foreground">Loading chart…</p>
        ) : null}
        {failed ? (
          <p className="pt-24 text-center text-sm text-muted-foreground">
            The chart could not load. The numbers are in the table below.
          </p>
        ) : null}
      </div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer font-medium">Data table</summary>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                <th className="border-b p-2">{xKey}</th>
                {series.map((item) => (
                  <th key={item.key} className="border-b p-2">
                    {item.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={String(row[xKey])}>
                  <td className="border-b p-2">{format(row[xKey])}</td>
                  {series.map((item) => (
                    <td key={item.key} className="border-b p-2 tabular-nums">
                      {format(row[item.key])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
      {source ? <p className="mt-2 text-xs text-muted-foreground">Source: {source}</p> : null}
    </figure>
  );
}
