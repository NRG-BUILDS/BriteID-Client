import type { ReactNode } from 'react';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Activity, BookOpen, ChevronDown, ChevronRight, KeyRound, LayoutDashboard, LifeBuoy, Menu, Terminal } from 'lucide-react';
import { Brand } from '../brand';
import { cn } from '../../lib/utils';
import type { ApiKey, KeyMode } from '../../types';
import type { SessionUser } from '../../lib/api';

const navItems = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/keys', label: 'API keys', icon: KeyRound },
  { to: '/playground', label: 'Playground', icon: Terminal },
  { to: '/usage', label: 'Usage', icon: Activity },
  { to: '/docs', label: 'Quickstart', icon: BookOpen },
];

export function AppShell({ children, keys, mode, setMode, flash, user, onSignOut }: { children: ReactNode; keys: ApiKey[]; mode: KeyMode; setMode: (mode: KeyMode) => void; flash: (message: string) => void; user: SessionUser; onSignOut: () => void }) {
  const [mobileNav, setMobileNav] = useState(false);
  return (
    <div className="min-h-screen bg-paper text-ink">
      <aside className={cn('fixed inset-y-0 left-0 z-30 flex w-[248px] -translate-x-full flex-col bg-ink px-4 py-6 text-slate-200 transition-transform md:translate-x-0', mobileNav && 'translate-x-0')}>
        <Brand />
        <button className="mt-8 flex w-full items-center gap-2.5 rounded-xl border border-[#35515a] bg-[#1d3b46] p-2.5 text-left text-white hover:bg-[#24434e]" onClick={() => flash('Workspace switcher is coming soon.')}>
          <span className="grid size-8 place-items-center rounded-lg bg-[#716350] text-sm font-bold text-[#f4e5ca]">B</span><span className="min-w-0 flex-1"><b className="block truncate text-xs">BriteID</b><small className="text-xs text-slate-400">Identity workspace</small></span><ChevronDown size={15} />
        </button>
        <p className="mb-2 mt-7 px-2 text-xs font-bold tracking-wide text-slate-400">Workspace</p>
        <nav aria-label="Main navigation" className="grid gap-1">{navItems.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === '/'} onClick={() => setMobileNav(false)} className={({ isActive }) => cn('flex min-h-10 items-center gap-3 rounded-lg px-3 text-xs font-medium text-[#b9c9c9] hover:bg-[#24434e] hover:text-white', isActive && 'bg-[#284b55] text-white')}>
            <Icon size={17} /><span>{label}</span>{label === 'API keys' && <span className="ml-auto grid size-5 place-items-center rounded-md bg-[#34535c] text-xs">{keys.filter((key) => key.active).length}</span>}
          </NavLink>
        ))}</nav>
        <div className="mt-auto">
          <div className="my-4 flex items-center gap-2.5 border-y border-[#35515a] px-2.5 py-3"><i className="size-2 rounded-full bg-emerald-400" /><span><b className="block text-xs">Identity verification</b><small className="text-xs text-slate-400">Secure API access</small></span></div>
          <button className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-xs text-[#b9c9c9] hover:bg-[#24434e] hover:text-white" onClick={() => flash('Support: hello@briteid.dev')}><LifeBuoy size={17} /> Help & support</button>
          <div className="mt-3 flex items-center gap-2.5 border-t border-[#35515a] px-1.5 pt-4"><span className="grid size-8 place-items-center rounded-lg bg-[#c9e5df] text-xs font-bold uppercase text-[#274953]">{user.name.slice(0, 2)}</span><span className="min-w-0 flex-1"><b className="block truncate text-xs">{user.name}</b><small className="text-xs text-slate-400">{user.email}</small></span><button className="text-xs text-slate-300 hover:text-white" onClick={onSignOut}>Sign out</button></div>
        </div>
      </aside>
      {mobileNav && <button className="fixed inset-0 z-20 bg-ink/50 md:hidden" aria-label="Close navigation" onClick={() => setMobileNav(false)} />}
      <div className="min-h-screen md:ml-[248px]">
        <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b border-slate-200/70 bg-white/90 px-4 backdrop-blur sm:px-7">
          <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden" aria-label="Open navigation" onClick={() => setMobileNav(true)}><Menu size={19} /></button>
          <div className="flex items-center gap-2 text-xs text-slate-400"><span className="hidden sm:inline">BriteID</span><ChevronRight className="hidden sm:inline" size={14} /><strong className="font-semibold text-slate-700">Identity workspace</strong></div>
          <div className="ml-auto flex items-center gap-2 sm:gap-4"><span className="hidden rounded border border-amber-100 bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800 sm:inline">Preview data</span>
            <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5" aria-label="Environment selector">{(['Sandbox', 'Live'] as const).map((item) => <button key={item} onClick={() => setMode(item)} className={cn('flex h-7 items-center gap-1.5 rounded-md px-2 text-xs text-slate-500', mode === item && 'bg-white font-semibold text-ink shadow-sm')}><i className={cn('size-1.5 rounded-full', item === 'Sandbox' ? 'bg-amber-500' : 'bg-emerald-500')} />{item}</button>)}</div>
            <span className="grid size-8 place-items-center rounded-lg bg-[#c9e5df] text-xs font-bold uppercase text-[#274953]">{user.name.slice(0, 2)}</span>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1440px] px-3 py-6 sm:px-6 sm:py-8 lg:px-10">{children}</main>
      </div>
    </div>
  );
}
