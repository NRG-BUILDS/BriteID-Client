import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Braces,
  CircleHelp,
  Fingerprint,
  LockKeyhole,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Brand } from "./brand";
import { Button } from "./ui/button";
import { apiRequest, type SessionUser } from "../lib/api";

export function AuthPage({
  mode,
  onAuthenticated,
}: {
  mode: "signup" | "login";
  onAuthenticated: (user: SessionUser) => void;
}) {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const isSignup = mode === "signup";
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { user } = await apiRequest<{ user: SessionUser }>(
        `/api/auth/${isSignup ? "signup" : "login"}`,
        {
          method: "POST",
          body: JSON.stringify({
            ...(isSignup ? { name } : {}),
            email,
            password,
          }),
        },
      );
      onAuthenticated(user);
      navigate("/", { replace: true });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not sign in.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <main className="grid min-h-screen bg-white md:grid-cols-[1.1fr_.9fr]">
      <section className="hidden lg:flex relative min-h-[280px] flex-col overflow-hidden bg-ink p-6 text-white sm:p-8 lg:px-16">
        <div className="pointer-events-none absolute -right-32 top-1/4 size-[520px] rounded-full border border-[#507078]/40 shadow-[0_0_0_70px_#17313c,0_0_0_71px_#50707840,0_0_0_145px_#17313c,0_0_0_146px_#50707840]" />
        <Brand />
        <div className="relative my-auto max-w-xl py-10 md:py-20">
          <span className="flex items-center gap-2 text-xs font-semibold text-[#8ecac1]">
            <i className="size-2 rounded-full bg-emerald-400" />
            Identity, connected
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Verification that fits the way you build.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-7 text-[#b5c9c9]">
            One simple API for trusted identity checks, built for the products
            people already use.
          </p>
          <div className="mt-9 flex max-w-sm items-center gap-3 rounded-xl border border-[#3d5b64] bg-[#1d3b46] p-4">
            <span className="grid size-10 place-items-center rounded-lg border border-[#49666d] bg-[#284852] text-[#a8d4ce]">
              <UserRound size={18} />
            </span>
            <i className="h-px flex-1 bg-[#61837f]" />
            <span className="grid size-10 place-items-center rounded-lg border border-[#49666d] bg-[#284852] text-[#a8d4ce]">
              <Braces size={18} />
            </span>
            <i className="h-px flex-1 bg-[#61837f]" />
            <span className="grid size-10 place-items-center rounded-lg border border-[#49666d] bg-[#284852] text-amber-300">
              <ShieldCheck size={18} />
            </span>
          </div>
          <small className="mt-2 block text-xs text-[#91aaad]">
            Customer consent · API request · Verified response
          </small>
        </div>
        <div className="relative flex justify-between border-t border-[#38545d] pt-4 text-xs text-[#9cb1b3]">
          <span className="flex items-center gap-1.5">
            <LockKeyhole size={13} />
            Secure server to server
          </span>
          <span>Built for Nigerian identity workflows</span>
        </div>
      </section>
      <section className="flex min-h-[480px] flex-col p-6 sm:p-8 lg:px-14">
        <form className="m-auto w-full max-w-sm py-10" onSubmit={submit}>
          <span className="grid size-11 place-items-center rounded-xl bg-teal/10 text-teal">
            <Fingerprint size={22} />
          </span>
          <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink">
            {isSignup ? "Create your workspace" : "Welcome back"}
          </h2>
          <p className="mb-6 mt-2 text-sm text-slate-500">
            {isSignup
              ? "Start exploring BriteID with a sandbox workspace."
              : "Sign in to your BriteID workspace."}
          </p>
          {isSignup && (
            <label className="mb-4 block text-xs font-semibold text-slate-700">
              Your name
              <input
                className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm font-normal outline-none placeholder:text-slate-400 focus:border-teal focus:ring-2 focus:ring-teal/20"
                placeholder="Amara Okafor"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </label>
          )}
          <label className="mb-4 block text-xs font-semibold text-slate-700">
            Work email
            <input
              className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm font-normal outline-none placeholder:text-slate-400 focus:border-teal focus:ring-2 focus:ring-teal/20"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label className="mb-4 block text-xs font-semibold text-slate-700">
            Password
            <input
              className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm font-normal outline-none placeholder:text-slate-400 focus:border-teal focus:ring-2 focus:ring-teal/20"
              type="password"
              placeholder="At least 8 characters"
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          {error && (
            <p
              role="alert"
              className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700"
            >
              {error}
            </p>
          )}
          <Button
            variant="teal"
            className="mt-2 w-full"
            type="submit"
            disabled={busy}
          >
            {busy ? "Please wait…" : isSignup ? "Create workspace" : "Sign in"}{" "}
            <ArrowRight size={15} />
          </Button>
          <div className="mt-5 text-center text-xs text-slate-500">
            {isSignup ? "Already have an account?" : "New to BriteID?"}{" "}
            <Link
              className="font-semibold text-teal hover:underline"
              to={isSignup ? "/login" : "/signup"}
            >
              {isSignup ? "Sign in" : "Create an account"}
            </Link>
          </div>
          <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-slate-400">
            <CircleHelp size={13} />
            Your workspace is secured with a signed session.
          </p>
        </form>
        <div className="flex justify-between text-xs text-slate-400">
          <span>© 2026 BriteID</span>
          <a
            href="mailto:hello@briteid.dev"
            className="text-teal hover:underline"
          >
            Contact support
          </a>
        </div>
      </section>
    </main>
  );
}
