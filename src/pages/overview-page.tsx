import { useEffect, useState } from 'react';
import { Activity, ArrowRight, CheckCircle2, ChevronRight, Fingerprint, KeyRound, LockKeyhole, Plus, ShieldCheck, UserRound, Braces, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { MetricCard } from '../components/metric-card';
import { PageHeading } from '../components/page-heading';
import { RequestTable } from '../components/request-table';
import { SectionTitle } from '../components/section-title';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { apiRequest, type UsageResponse } from '../lib/api';
import type { ApiKey, KeyMode } from '../types';

const emptyUsage: UsageResponse = { summary: { total: 0, successes: 0, failures: 0, avgLatency: 0 }, history: [] };

export function OverviewPage({ mode, keys }: { mode: KeyMode; keys: ApiKey[] }) {
  const [usage, setUsage] = useState(emptyUsage);
  useEffect(() => { apiRequest<UsageResponse>('/api/dashboard/usage?range=24%20hours&keyId=all').then(setUsage).catch(() => undefined); }, []);
  const activeKeys = keys.filter((key) => key.active);
  const hasActiveKey = activeKeys.length > 0;
  const successRate = usage.summary.total ? `${(usage.summary.successes / usage.summary.total * 100).toFixed(1)}%` : '—';
  return <div>
    <PageHeading title="Your identity workspace" description="Monitor verification activity and manage your integrations." action={<Link to={hasActiveKey ? '/playground' : '/keys'} className="w-full sm:w-auto"><Button variant="teal" className="w-full">{hasActiveKey ? <><Zap size={15} /> Run a verification</> : <><Plus size={16} /> Create an API Key</>}</Button></Link>} />
    <section className="grid overflow-hidden rounded-xl bg-[#e8f1ef] lg:grid-cols-[.9fr_1.1fr]">
      <div className="p-5 sm:p-7"><span className="flex items-center gap-2 text-xs font-bold text-[#527c78]"><i className="size-1.5 rounded-full bg-emerald-600" />{mode} environment</span><h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-ink">Identity checks,<br />without the guesswork.</h2><p className="mt-2 max-w-xs text-sm leading-6 text-[#5e7478]">Run a sandbox request or connect your product using the BriteID API.</p><div className="mt-5 flex flex-wrap items-center gap-4"><Link to={hasActiveKey ? '/playground' : '/keys'}><Button>{hasActiveKey ? 'Open playground' : 'Create an API Key'} <ArrowRight size={15} /></Button></Link><Link className="inline-flex items-center gap-1 text-xs font-semibold text-teal hover:text-[#175b57]" to="/docs">Read quickstart <ChevronRight size={15} /></Link></div></div>
      <div className="m-3 self-center rounded-xl border border-[#d6e4e0] bg-[#f8fbfa] p-4 sm:m-5"><div className="flex items-center gap-2.5"><span className="grid size-9 place-items-center rounded-lg bg-[#e1f1ed] text-teal"><Fingerprint size={19} /></span><span className="flex-1"><b className="block text-xs text-ink">Verification flow</b><small className="text-xs text-slate-500">Secure server-to-server requests</small></span><CheckCircle2 className="text-emerald-700" size={18} /></div><div className="mx-12 my-4 flex items-center"><i className="size-1.5 rounded-full bg-[#75b4a9]" /><i className="h-px flex-1 bg-[#a9cbc5]" /><i className="size-1.5 rounded-full bg-[#75b4a9]" /><i className="h-px flex-1 bg-[#a9cbc5]" /><i className="size-1.5 rounded-full bg-[#75b4a9]" /></div><div className="grid grid-cols-3 text-center"><FlowNode icon={<UserRound size={17} />} title="Your customer" text="Consent provided" /><FlowNode icon={<Braces size={17} />} title="Your server" text="BriteID API key" teal /><FlowNode icon={<ShieldCheck size={17} />} title="Identity API" text="Verified response" amber /></div><div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500"><span className="flex items-center gap-1"><LockKeyhole size={12} /> Keep keys on your server</span><span className="font-semibold text-emerald-800">Secure requests</span></div></div>
    </section>
    <section className="mt-4 grid grid-cols-2 overflow-hidden rounded-xl border border-slate-200/80 bg-white sm:grid-cols-4"><MetricCard label="Requests (24h)" value={usage.summary.total.toLocaleString()} detail="all API keys" icon={<Activity size={16} />} /><MetricCard label="Success rate" value={successRate} detail={`${usage.summary.successes} verified`} icon={<CheckCircle2 size={16} />} /><MetricCard label="Active API keys" value={String(activeKeys.length)} detail="Sandbox and live" icon={<KeyRound size={16} />} /><MetricCard label="Avg. response time" value={`${usage.summary.avgLatency.toLocaleString()} ms`} detail="last 24 hours" icon={<Activity size={16} />} /></section>
    <div className="mt-4 grid gap-4 lg:grid-cols-[1.65fr_.9fr]">
      <Card className="p-4 sm:p-5"><SectionTitle title="Your API keys" action={<Link className="inline-flex items-center gap-1 text-xs font-semibold text-teal" to="/keys">Manage <ArrowRight size={14} /></Link>} />{activeKeys.length ? <div className="mt-3 divide-y divide-slate-100">{activeKeys.slice(0, 4).map((key) => <div key={key.id} className="flex items-center gap-3 py-3"><KeyRound size={16} className="text-slate-400" /><span className="min-w-0 flex-1"><b className="block truncate text-xs text-slate-700">{key.name}</b><code className="text-xs text-slate-400">{key.prefix}</code></span><Badge className={key.mode === 'Live' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}>{key.mode}</Badge></div>)}</div> : <div className="grid justify-items-center gap-2 py-8 text-center"><KeyRound className="text-teal" /><p className="text-xs text-slate-500">Create your first API key to connect an application.</p><Link to="/keys" className="flex items-center gap-1 text-xs font-semibold text-teal"><Plus size={14} /> Create API key</Link></div>}</Card>
      <Card className="p-4 sm:p-5"><SectionTitle title="Build your integration" /><div className="mt-4 rounded-lg border border-slate-100 bg-slate-50 p-3"><b className="block text-xs text-slate-700">Keep your API key private</b><p className="mt-1 text-xs leading-5 text-slate-500">Send requests from your backend and store keys in server-side environment variables.</p></div><Link to="/docs" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-teal">View quickstart <ArrowRight size={14} /></Link></Card>
    </div>
    <Card className="mt-4 p-4 pb-1 sm:p-5"><SectionTitle title="Recent requests" action={<Link className="inline-flex items-center gap-1 text-xs font-semibold text-teal" to="/usage">View activity <ArrowRight size={14} /></Link>} /><div className="mt-3"><RequestTable compact rows={usage.history} /></div></Card>
  </div>;
}

function FlowNode({ icon, title, text, teal = false, amber = false }: { icon: ReactNode; title: string; text: string; teal?: boolean; amber?: boolean }) {
  return <div className="grid justify-items-center gap-1"><span className={`grid size-8 place-items-center rounded-lg border border-slate-200 bg-white ${teal ? 'text-teal' : amber ? 'text-amber-700' : 'text-slate-600'}`}>{icon}</span><b className="text-xs text-slate-700">{title}</b><small className="text-xs text-slate-400">{text}</small></div>;
}
