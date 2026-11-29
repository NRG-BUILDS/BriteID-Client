import { useEffect, useState } from 'react';
import { Activity, ArrowDownToLine, CheckCircle2, EyeOff, Gauge, X } from 'lucide-react';
import { MetricCard } from '../components/metric-card';
import { RequestTable } from '../components/request-table';
import { PageHeading } from '../components/page-heading';
import { SectionTitle } from '../components/section-title';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { apiRequest, type UsageResponse } from '../lib/api';
import type { ApiKey } from '../types';

export function UsagePage({ keys, flash }: { keys: ApiKey[]; flash: (message: string) => void }) {
  const [range, setRange] = useState('7 days');
  const [keyId, setKeyId] = useState('all');
  const [data, setData] = useState<UsageResponse>({ summary: { total: 0, successes: 0, failures: 0, avgLatency: 0 }, history: [] });
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ range, keyId });
    apiRequest<UsageResponse>(`/api/dashboard/usage?${params}`).then(setData).catch((error: Error) => flash(error.message)).finally(() => setLoading(false));
  }, [range, keyId]);
  const exportCsv = () => {
    const rows = [['Timestamp', 'Endpoint', 'API key', 'Mode', 'Outcome', 'Status code', 'Latency ms'], ...data.history.map((row) => [new Date(row.time).toISOString(), row.type, row.key, row.mode, row.result, String(row.statusCode), row.duration.replace(' ms', '')])];
    const blob = new Blob([rows.map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(',')).join('\n')], { type: 'text/csv' });
    const href = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = href; link.download = 'briteid-usage.csv'; link.click(); URL.revokeObjectURL(href);
  };
  const successRate = data.summary.total ? `${Math.round(data.summary.successes / data.summary.total * 1000) / 10}%` : '—';
  return <div><PageHeading title="Usage" description="See how your applications use identity verification." action={<Button variant="outline" onClick={exportCsv} disabled={!data.history.length}><ArrowDownToLine size={15} />Export report</Button>} />
    <div className="mb-4 flex flex-wrap items-end gap-3"><label className="grid gap-1.5 text-xs font-semibold text-slate-500">Time period<select className="h-9 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-normal text-slate-600" value={range} onChange={(event) => setRange(event.target.value)}><option>24 hours</option><option>7 days</option><option>30 days</option><option>90 days</option></select></label><label className="grid gap-1.5 text-xs font-semibold text-slate-500">API key<select className="h-9 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-normal text-slate-600" value={keyId} onChange={(event) => setKeyId(event.target.value)}><option value="all">All keys</option>{keys.map((key) => <option key={key.id} value={key.id}>{key.name}</option>)}</select></label><span className="ml-auto pb-2 text-xs text-slate-400">Showing {range.toLowerCase()} · {loading ? 'Updating…' : data.summary.total.toLocaleString() + ' requests'}</span></div>
    <section className="grid grid-cols-2 overflow-hidden rounded-xl border border-slate-200/80 bg-white sm:grid-cols-4"><MetricCard label="Total requests" value={data.summary.total.toLocaleString()} detail="in selected period" icon={<Activity size={16} />} /><MetricCard label="Verified" value={data.summary.successes.toLocaleString()} detail={`${successRate} success rate`} icon={<CheckCircle2 size={16} />} /><MetricCard label="Unsuccessful" value={data.summary.failures.toLocaleString()} detail={data.summary.total ? `${(100 - Number.parseFloat(successRate)).toFixed(1)}% of requests` : 'in selected period'} icon={<X size={16} />} /><MetricCard label="Avg. latency" value={`${data.summary.avgLatency.toLocaleString()} ms`} detail="in selected period" icon={<Gauge size={16} />} /></section>
    <Card className="mt-4 overflow-hidden"><div className="p-4 sm:p-5"><SectionTitle title="Request history" /></div><div className="px-4 pb-1 sm:px-5"><RequestTable rows={data.history} /></div></Card><p className="mt-3 flex items-center gap-1.5 text-xs text-slate-400"><EyeOff size={13} />Request history stores metadata only. Identity inputs and response fields are never saved.</p>
  </div>;
}
