import type { ReactNode } from 'react';

export function MetricCard({ label, value, detail, change, icon }: { label: string; value: string; detail: string; change?: string; icon: ReactNode }) {
  return (
    <div className="min-w-0 border-b border-r border-slate-100 p-3.5 last:border-r-0 sm:p-4 [&:nth-child(2)]:border-r-0 sm:[&:nth-child(2)]:border-r [&:nth-child(n+3)]:border-b-0 sm:[&:nth-child(n+3)]:border-b-0">
      <div className="flex items-center justify-between gap-2 text-xs text-slate-500"><span>{label}</span><span className="text-[#78908e]">{icon}</span></div>
      <strong className="mt-2 block font-display text-xl font-bold tracking-tight text-[#203b44]">{value}</strong>
      <div className="mt-1 flex items-center gap-1 text-xs text-slate-400">{change && <b className="font-semibold text-emerald-700">↗ {change}</b>}<span>{detail}</span></div>
    </div>
  );
}
