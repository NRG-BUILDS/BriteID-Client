import { useState } from 'react';
import { ArrowRight, Copy, Eye, EyeOff, KeyRound, LockKeyhole, Plus, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeading } from '../components/page-heading';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { verificationKinds } from '../data/demo';
import { cn } from '../lib/utils';
import { apiRequest, scopeIds, type ServerKey } from '../lib/api';
import type { ApiKey, KeyMode, VerifyKind } from '../types';

export function KeysPage({ keys, refreshKeys, flash }: { keys: ApiKey[]; refreshKeys: () => Promise<void>; flash: (message: string) => void }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [mode, setMode] = useState<KeyMode>('Sandbox');
  const [scopes, setScopes] = useState<VerifyKind[]>(['NIN']);
  const [secret, setSecret] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [busy, setBusy] = useState(false);
  const toggleScope = (scope: VerifyKind) => setScopes((items) => items.includes(scope) ? items.filter((item) => item !== scope) : [...items, scope]);
  const copy = async (text: string) => { try { await navigator.clipboard.writeText(text); flash('Copied to clipboard.'); } catch { flash('Clipboard access is unavailable.'); } };
  const createKey = async () => {
    setBusy(true);
    try {
      const result = await apiRequest<{ key: ServerKey; secret: string }>('/api/keys', { method: 'POST', body: JSON.stringify({ name: name.trim(), mode, scopes: scopes.map((scope) => scopeIds[scope]) }) });
      await refreshKeys(); setSecret(result.secret); setRevealed(false); setName(''); setScopes(['NIN']);
    } catch (error) { flash(error instanceof Error ? error.message : 'Could not create API key.'); }
    finally { setBusy(false); }
  };
  const revoke = async (key: ApiKey) => {
    if (!key.active) {
      if (!window.confirm(`Remove revoked key “${key.name}”?`)) return;
      try { await apiRequest(`/api/keys/${key.id}`, { method: 'DELETE' }); await refreshKeys(); flash('Revoked key removed.'); } catch (error) { flash(error instanceof Error ? error.message : 'Could not remove API key.'); }
      return;
    }
    if (!window.confirm(`Revoke “${key.name}”? Applications using it will stop working.`)) return;
    try { await apiRequest(`/api/keys/${key.id}/revoke`, { method: 'POST' }); await refreshKeys(); flash('API key revoked.'); } catch (error) { flash(error instanceof Error ? error.message : 'Could not revoke API key.'); }
  };
  const close = () => { setOpen(false); setSecret(''); };
  return <div>
    <PageHeading title="API keys" description="Create scoped credentials for your applications." action={<Button variant="teal" onClick={() => setOpen(true)}><Plus size={16} /> Create API key</Button>} />
    <div className="mb-4 flex items-center gap-3 rounded-xl border border-[#e0ebe8] bg-[#edf5f2] p-3"><span className="grid size-8 place-items-center rounded-lg bg-[#dcece7] text-[#347d74]"><LockKeyhole size={16} /></span><div className="flex-1"><b className="block text-xs text-slate-700">Keep your keys safe</b><small className="text-xs text-slate-500">Never expose a key in browser or mobile app code.</small></div><Link className="hidden items-center gap-1 text-xs font-semibold text-teal sm:inline-flex" to="/docs">Key security <ArrowRight size={14} /></Link></div>
    <Card className="overflow-hidden"><div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5"><div><h2 className="font-display text-sm font-bold text-ink">Workspace keys</h2><p className="mt-1 text-xs text-slate-500">{keys.filter((item) => item.active).length} active credentials</p></div><span className="text-xs text-slate-500">Keys are hashed and shown once</span></div>
      {keys.length ? <div className="overflow-x-auto"><table className="w-full min-w-[820px] border-collapse text-left"><thead><tr className="h-10 border-y border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-400"><th className="pl-5">Name</th><th>Key</th><th>Environment</th><th>Permissions</th><th>Last used</th><th>Status</th><th /></tr></thead><tbody>{keys.map((key) => <tr key={key.id} className={cn('h-[60px] border-b border-slate-100 last:border-0', !key.active && 'opacity-50')}><td className="pl-5"><b className="block text-xs text-slate-700">{key.name}</b><small className="text-xs text-slate-400">Created {key.created}</small></td><td><button onClick={() => copy(key.prefix)} className="flex items-center gap-2 text-xs text-slate-500"><code>{key.prefix}</code><Copy size={13} /></button></td><td><Badge className={key.mode === 'Live' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}>{key.mode}</Badge></td><td><div className="flex gap-1">{key.scopes.slice(0, 3).map((item) => <span key={item} className="rounded bg-slate-100 px-1.5 py-1 text-xs text-slate-600">{item}</span>)}{key.scopes.length > 3 && <span className="rounded bg-slate-100 px-1.5 py-1 text-xs text-slate-600">+{key.scopes.length - 3}</span>}</div></td><td className="text-xs text-slate-500">{key.lastUsed}</td><td><span className="inline-flex items-center gap-1.5 text-xs text-emerald-800"><i className={cn('size-1.5 rounded-full', key.active ? 'bg-emerald-500' : 'bg-slate-400')} />{key.active ? 'Active' : 'Revoked'}</span></td><td className="pr-3"><button className="rounded p-1.5 text-slate-400 hover:bg-slate-100" aria-label={`${key.active ? 'Revoke' : 'Remove'} ${key.name}`} onClick={() => void revoke(key)}><span className="text-lg leading-none">···</span></button></td></tr>)}</tbody></table></div> : <div className="grid justify-items-center gap-2 py-12 text-center"><KeyRound className="text-teal" /><b className="text-sm text-ink">No API keys yet</b><p className="text-xs text-slate-500">Create a key to connect your first application.</p><Button variant="teal" onClick={() => setOpen(true)}><Plus size={14} />Create API key</Button></div>}
    </Card>
    {open && <div className="fixed inset-0 z-40 flex items-start justify-center overflow-y-auto bg-ink/50 p-4 sm:items-center" onMouseDown={(event) => event.target === event.currentTarget && close()}><div role="dialog" aria-modal="true" aria-labelledby="api-key-dialog-title" className="my-4 max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-xl border border-slate-200 bg-white p-5 shadow-2xl"><div className="flex items-start justify-between gap-3"><div className="flex gap-3"><span className="grid size-9 place-items-center rounded-lg bg-teal/10 text-teal"><KeyRound size={17} /></span><div><h2 id="api-key-dialog-title" className="font-display text-base font-bold text-ink">{secret ? 'Your new API key' : 'Create an API key'}</h2><p className="mt-1 text-xs text-slate-500">{secret ? 'Copy it now. You cannot view it again later.' : 'Name the key and choose what it can access.'}</p></div></div><button className="rounded p-1 text-slate-400 hover:bg-slate-100" aria-label="Close dialog" onClick={close}><X size={18} /></button></div>
      {secret ? <><div className="mt-5 flex gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-900"><EyeOff size={15} />This secret is shown once. Store it somewhere safe.</div><div className="mt-3 flex min-w-0 items-center gap-2 rounded-lg border border-slate-200 p-2"><code className="min-w-0 flex-1 break-all whitespace-normal text-xs text-slate-700">{revealed ? secret : `${secret.slice(0, 12)}${'•'.repeat(20)}`}</code><button className="shrink-0 rounded p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Toggle key visibility" onClick={() => setRevealed((value) => !value)}>{revealed ? <EyeOff size={15} /> : <Eye size={15} />}</button><button className="shrink-0 rounded p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Copy API key" onClick={() => copy(secret)}><Copy size={15} /></button></div><div className="mt-5 flex justify-end"><Button variant="outline" onClick={close}>Done</Button></div></> : <><label className="mt-5 block text-xs font-semibold text-slate-700">Key name<input autoFocus className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm font-normal outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" placeholder="e.g. Customer onboarding" value={name} onChange={(event) => setName(event.target.value)} /></label><label className="mt-4 block text-xs font-semibold text-slate-700">Environment<select className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" value={mode} onChange={(event) => setMode(event.target.value as KeyMode)}><option>Sandbox</option><option>Live</option></select></label><fieldset className="mt-4"><legend className="mb-2 text-xs font-semibold text-slate-700">Verification permissions</legend><div className="grid grid-cols-2 gap-2">{verificationKinds.map((scope) => <label key={scope} className="flex items-center gap-2 rounded-lg border border-slate-200 p-2.5 text-xs text-slate-600"><input type="checkbox" className="accent-teal" checked={scopes.includes(scope)} onChange={() => toggleScope(scope)} />{scope}</label>)}</div></fieldset><div className="mt-5 flex justify-end gap-2"><Button variant="outline" onClick={close}>Cancel</Button><Button variant="teal" disabled={!name.trim() || !scopes.length || busy} onClick={() => void createKey()}>{busy ? 'Creating…' : <>Create key <ArrowRight size={14} /></>}</Button></div></>}
    </div></div>}
  </div>;
}
