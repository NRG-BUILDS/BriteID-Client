import { useEffect, useMemo, useState } from 'react';
import { Braces, CheckCircle2, Copy, EyeOff, LockKeyhole, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeading } from '../components/page-heading';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { endpoints, verificationKinds } from '../data/demo';
import { apiRequest } from '../lib/api';
import type { ApiKey, VerifyKind } from '../types';

type Reason = { key: string; label: string };
const initialValues: Record<string, string> = { nin: '', shareCode: '', phone: '', firstName: '', lastName: '', dateOfBirth: '', gender: '' };

export function PlaygroundPage({ keys, flash }: { keys: ApiKey[]; flash: (message: string) => void }) {
  const [kind, setKind] = useState<VerifyKind>('NIN');
  const [reason, setReason] = useState('efccCheck');
  const [reasons, setReasons] = useState<Reason[]>([{ key: 'efccCheck', label: 'EFCC Check' }]);
  const [response, setResponse] = useState<unknown>();
  const [duration, setDuration] = useState(0);
  const [statusCode, setStatusCode] = useState(200);
  const [busy, setBusy] = useState(false);
  const [selectedKey, setSelectedKey] = useState('');
  const [values, setValues] = useState<Record<string, string>>(initialValues);
  const permitted = keys.filter((key) => key.active);
  const activeKey = permitted.find((key) => key.id === (selectedKey || permitted[0]?.id));
  const fields: [string, string, string][] = kind === 'NIN' ? [['nin', 'NIN', '11-digit NIN']] : kind === 'Share code' ? [['shareCode', 'Share code', 'Code from NIMC app']] : kind === 'Phone' ? [['phone', 'Phone number', '+234 801 234 5678']] : [['firstName', 'First name', 'First name'], ['lastName', 'Last name', 'Last name'], ['dateOfBirth', 'Date of birth', 'YYYY-MM-DD'], ['gender', 'Gender', 'Gender']];
  const body = useMemo(() => {
    const result: Record<string, string> = { requestReason: reason };
    fields.forEach(([field]) => { result[field] = values[field] ?? ''; });
    return result;
  }, [fields, reason, values]);
  useEffect(() => { apiRequest<{ reasons: Reason[] }>('/api/dashboard/request-reasons').then((result) => { setReasons(result.reasons); if (result.reasons[0]) setReason(result.reasons[0].key); }).catch((error: Error) => flash(error.message)); }, []);
  const copy = async (text: string) => { try { await navigator.clipboard.writeText(text); flash('Copied to clipboard.'); } catch { flash('Clipboard access is unavailable.'); } };
  const run = async () => {
    if (!activeKey) { flash('Create an active API key first.'); return; }
    setBusy(true); setResponse(undefined);
    try {
      const result = await apiRequest<{ response: unknown; statusCode: number; durationMs: number }>('/api/dashboard/verify', { method: 'POST', body: JSON.stringify({ keyId: activeKey.id, scope: ({ NIN: 'raw-nin', 'Share code': 'sharecode', Phone: 'phone-verification', Demography: 'demography-search' } as Record<VerifyKind, string>)[kind], body }) });
      setResponse(result.response); setDuration(result.durationMs); setStatusCode(result.statusCode);
    } catch (error) {
      setResponse({ status: false, message: error instanceof Error ? error.message : 'Verification failed.' }); setDuration(0); setStatusCode(400);
    } finally { setBusy(false); }
  };
  const success = (response as { status?: boolean } | undefined)?.status !== false;
  return <div><PageHeading title="API playground" description="Try a verification using one of your scoped BriteID keys." action={<Badge className={activeKey?.mode === 'Live' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}>{activeKey?.mode ?? 'No'} environment</Badge>} />
    <div className={`mb-4 flex items-start gap-2 rounded-lg border p-3 text-xs ${activeKey?.mode === 'Live' ? 'border-orange-200 bg-orange-50 text-orange-900' : 'border-amber-100 bg-amber-50 text-amber-900'}`}><ShieldCheck size={16} className="mt-0.5 shrink-0" /><span>{activeKey?.mode === 'Live' ? <><b>Live verification may incur a charge.</b> Use only with the person’s consent and authorized details.</> : <><b>Sandbox mode.</b> This key returns synthetic identity data and does not run a live check.</>}</span></div>
    <div className="grid items-start gap-4 xl:grid-cols-2"><Card className="p-4 sm:p-5"><div className="mb-5 flex items-start justify-between"><div><span className="text-xs font-bold tracking-widest text-[#78908f]">REQUEST</span><h2 className="mt-1 font-display text-sm font-bold text-ink">Build a verification</h2></div><Badge className="bg-teal-50 text-teal-800">POST</Badge></div>
      <label className="mb-4 block text-xs font-semibold text-slate-700">API key<select className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs font-normal text-slate-600 outline-none focus:border-teal" value={activeKey?.id ?? ''} onChange={(event) => setSelectedKey(event.target.value)}>{permitted.map((key) => <option key={key.id} value={key.id}>{key.name} · {key.mode} · {key.scopes.join(', ')}</option>)}</select></label>
      {!permitted.length && <p className="mb-3 text-xs text-amber-800">No active API keys. <Link className="underline" to="/keys">Create one</Link>.</p>}
      <fieldset><legend className="mb-2 text-xs font-semibold text-slate-700">Verification type</legend><div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{verificationKinds.map((item) => <button type="button" key={item} className={`h-9 rounded-md border px-2 text-xs ${kind === item ? 'border-teal/40 bg-teal/5 font-semibold text-teal' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`} onClick={() => { setKind(item); setResponse(undefined); }}>{item}</button>)}</div></fieldset>
      <div className="my-4 flex items-center gap-2 rounded-md border border-slate-100 bg-slate-50 px-2.5 py-2"><span className="text-xs font-bold text-teal">POST</span><code className="min-w-0 flex-1 truncate text-xs text-slate-500">api.briteid.dev{endpoints[kind]}</code><button className="text-slate-400 hover:text-teal" onClick={() => copy(`https://api.briteid.dev${endpoints[kind]}`)} aria-label="Copy endpoint"><Copy size={14} /></button></div>
      <div className="grid gap-x-3 sm:grid-cols-2">{fields.map(([field, label, placeholder]) => <label key={field} className="mb-3 block text-xs font-semibold text-slate-700">{label}<input className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm font-normal outline-none placeholder:text-slate-400 focus:border-teal focus:ring-2 focus:ring-teal/20" placeholder={placeholder} value={values[field] ?? ''} onChange={(event) => setValues((items) => ({ ...items, [field]: event.target.value }))} /></label>)}<label className="mb-3 block text-xs font-semibold text-slate-700 sm:col-span-2">Reason for request<select value={reason} onChange={(event) => setReason(event.target.value)} className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal outline-none focus:border-teal">{reasons.map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}</select></label></div>
      <details className="mb-4 rounded-lg border border-slate-100"><summary className="cursor-pointer px-3 py-2.5 text-xs text-slate-500">View request body</summary><pre className="overflow-x-auto border-t border-slate-100 bg-slate-50 p-3 text-xs text-slate-600">{JSON.stringify(body, null, 2)}</pre></details>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4"><span className="flex items-center gap-1.5 text-xs text-slate-400"><LockKeyhole size={13} />Inputs are not saved</span><Button variant="teal" onClick={() => void run()} disabled={busy || !activeKey}>{busy ? 'Checking…' : <><Zap size={14} /> Run {activeKey?.mode === 'Live' ? 'live' : 'sandbox'} check</>}</Button></div>
    </Card>
    <Card className="min-h-[480px] p-4 sm:p-5"><div className="mb-5 flex items-center justify-between gap-3"><div><span className="text-xs font-bold tracking-widest text-[#78908f]">RESPONSE</span><h2 className="mt-1 font-display text-sm font-bold text-ink">{response !== undefined ? 'Verification complete' : 'Your response will appear here'}</h2></div>{response !== undefined && <Badge className={success ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'}><CheckCircle2 size={13} className="mr-1" />{statusCode} {success ? 'OK' : 'Error'}</Badge>}</div>
      {response ? <><div className="flex justify-between border-t border-slate-100 py-3 text-xs text-slate-400"><span>{duration} ms</span><span>Request ID <code className="text-slate-600">{(response as { data?: { requestId?: string } })?.data?.requestId ?? '—'}</code></span></div><div className="flex items-center justify-between rounded-t-md bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-500"><span>JSON</span><button aria-label="Copy response" className="hover:text-teal" onClick={() => copy(JSON.stringify(response, null, 2))}><Copy size={14} /></button></div><pre className="max-h-[360px] min-h-[290px] overflow-auto rounded-b-md bg-ink p-3 text-xs leading-6 text-[#b5d8d1]">{JSON.stringify(response, null, 2)}</pre><p className="mt-3 flex items-center gap-1.5 text-xs text-slate-400"><EyeOff size={13} />Response appears here only; BriteID does not retain identity fields.</p></> : <div className="flex min-h-[360px] flex-col items-center justify-center px-5 text-center"><span className="grid size-11 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-teal"><Braces size={21} /></span><h3 className="mt-4 text-sm font-bold text-slate-700">Ready when you are</h3><p className="mt-1 max-w-xs text-xs leading-5 text-slate-500">Choose a verification, add request details, then run the check to inspect the response.</p><div className="mt-5 flex flex-wrap justify-center gap-3 text-xs text-slate-500"><span>① Select a check</span><span>② Enter details</span><span>③ Inspect response</span></div></div>}
    </Card></div>
  </div>;
}
