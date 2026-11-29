import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { AppShell } from './components/layout/app-shell';
import { AuthPage } from './components/auth-page';
import { OverviewPage } from './pages/overview-page';
import { KeysPage } from './pages/keys-page';
import { PlaygroundPage } from './pages/playground-page';
import { UsagePage } from './pages/usage-page';
import { DocsPage } from './pages/docs-page';
import { apiRequest, scopeNames, type ServerKey, type SessionUser } from './lib/api';
import type { ApiKey, KeyMode } from './types';

function toClientKey(key: ServerKey): ApiKey {
  return { ...key, scopes: key.scopes.map((scope) => scopeNames[scope] ?? scope) as ApiKey['scopes'], created: key.created ? new Date(key.created).toLocaleDateString() : 'Recently', lastUsed: key.lastUsed ? new Date(key.lastUsed).toLocaleString() : 'Never' };
}

export default function App() {
  const location = useLocation();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [keys, setKeys] = useState<ApiKey[]>([]);
  const [mode, setMode] = useState<KeyMode>('Sandbox');
  const [toast, setToast] = useState('');
  const [loading, setLoading] = useState(true);
  const flash = (message: string) => { setToast(message); window.setTimeout(() => setToast(''), 2600); };
  const refreshKeys = async () => {
    const result = await apiRequest<{ keys: ServerKey[] }>('/api/keys');
    setKeys(result.keys.map(toClientKey));
  };

  useEffect(() => {
    apiRequest<{ user: SessionUser }>('/api/auth/me').then(({ user: current }) => setUser(current)).catch(() => setUser(null)).finally(() => setLoading(false));
  }, []);
  useEffect(() => { if (user) refreshKeys().catch((error: Error) => flash(error.message)); }, [user]);

  const authRoute = location.pathname === '/signup' || location.pathname === '/login';
  if (loading) return <div className="grid min-h-screen place-items-center text-sm text-slate-500">Loading your workspace…</div>;
  if (!user && !authRoute) return <Navigate to="/login" replace />;
  if (user && authRoute) return <Navigate to="/" replace />;
  if (authRoute) return <AuthPage mode={location.pathname === '/signup' ? 'signup' : 'login'} onAuthenticated={setUser} />;

  const signOut = async () => { await apiRequest('/api/auth/logout', { method: 'POST' }); setUser(null); setKeys([]); };
  return <AppShell keys={keys} mode={mode} setMode={setMode} flash={flash} user={user!} onSignOut={signOut}>
    <Routes>
      <Route path="/" element={<OverviewPage mode={mode} keys={keys} />} />
      <Route path="/keys" element={<KeysPage keys={keys} refreshKeys={refreshKeys} flash={flash} />} />
      <Route path="/playground" element={<PlaygroundPage keys={keys} flash={flash} />} />
      <Route path="/usage" element={<UsagePage keys={keys} flash={flash} />} />
      <Route path="/docs" element={<DocsPage flash={flash} />} />
      <Route path="*" element={<OverviewPage mode={mode} keys={keys} />} />
    </Routes>
    {toast && <div role="status" className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg border border-emerald-100 bg-white px-4 py-3 text-xs text-emerald-900 shadow-lg"><CheckCircle2 size={17} />{toast}</div>}
  </AppShell>;
}
