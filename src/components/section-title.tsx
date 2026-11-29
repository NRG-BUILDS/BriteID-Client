import type { ReactNode } from 'react';

export function SectionTitle({ title, action }: { title: string; action?: ReactNode }) {
  return <div className="flex items-center justify-between gap-4"><h2 className="font-display text-sm font-bold tracking-tight text-[#233c44]">{title}</h2>{action}</div>;
}
