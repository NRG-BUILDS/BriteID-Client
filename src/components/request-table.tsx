import { cn } from '../lib/utils';
import type { RequestHistoryItem } from '../lib/api';

export function RequestTable({ compact = false, rows = [] }: { compact?: boolean; rows?: RequestHistoryItem[] }) {
  const items = compact ? rows.slice(0, 4) : rows;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-left">
        <thead><tr className="h-9 border-b border-slate-100 text-xs font-semibold text-slate-400"><th>Request</th><th>API key</th><th>Environment</th><th>Result</th><th>Response time</th><th /></tr></thead>
        <tbody>{items.length ? items.map((row) => (
          <tr key={row.id} className="h-[50px] border-b border-slate-100 last:border-0">
            <td><div className="flex items-center gap-2.5"><span className={cn('grid size-7 place-items-center rounded-lg text-xs font-bold', row.mode === 'Live' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700')}>{row.type.slice(0, 1)}</span><span><b className="block text-xs font-semibold text-slate-700">{row.type}</b><small className="text-xs text-slate-400">{new Date(row.time).toLocaleString()}</small></span></div></td>
            <td className="text-xs text-slate-500">{row.key}</td>
            <td><span className={cn('rounded px-2 py-1 text-xs font-semibold', row.mode === 'Live' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800')}>{row.mode}</span></td>
            <td><span className="inline-flex items-center gap-1.5 text-xs text-slate-600"><i className={cn('size-1.5 rounded-full', row.result === 'Verified' ? 'bg-emerald-500' : 'bg-orange-400')} />{row.result}</span></td>
            <td className="text-xs text-slate-500">{row.duration}</td>
            <td><span className="rounded px-2 py-1 text-xs text-slate-400">{row.id}</span></td>
          </tr>
        )) : <tr><td colSpan={6} className="py-10 text-center text-xs text-slate-400">No requests match this key and time range.</td></tr>}</tbody>
      </table>
    </div>
  );
}
