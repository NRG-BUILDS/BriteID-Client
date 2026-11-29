import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  CircleHelp,
  Copy,
  Terminal,
} from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeading } from "../components/page-heading";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { endpoints, verificationKinds } from "../data/demo";
import type { VerifyKind } from "../types";

export function DocsPage({ flash }: { flash: (message: string) => void }) {
  const [language, setLanguage] = useState<"Node.js" | "cURL">("Node.js");
  const [kind, setKind] = useState<VerifyKind>("NIN");
  const sample =
    kind === "NIN"
      ? { nin: "11111111111", requestReason: "efccCheck" }
      : kind === "Share code"
        ? { shareCode: "ABC-1234-5678", requestReason: "efccCheck" }
        : kind === "Phone"
          ? { phone: "+2348012345678", requestReason: "efccCheck" }
          : {
              firstName: "Chinedu",
              lastName: "Okafor",
              dateOfBirth: "1990-05-14",
              gender: "Male",
              requestReason: "efccCheck",
            };
  const code =
    language === "cURL"
      ? `curl -X POST https://api.briteid.dev${endpoints[kind]} -H "Authorization: Bearer YOUR_BRITEID_KEY" -H "Content-Type: application/json" -d '${JSON.stringify(sample)}'`
      : `const response = await fetch('https://api.briteid.dev${endpoints[kind]}', {\n  method: 'POST',\n  headers: {\n    Authorization: 'Bearer ' + process.env.BRITEID_API_KEY,\n    'Content-Type': 'application/json',\n  },\n  body: JSON.stringify(${JSON.stringify(sample, null, 2)}),\n});\n\nconst result = await response.json();\nconsole.log(result.data);`;
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      flash("Copied to clipboard.");
    } catch {
      flash("Clipboard access is unavailable.");
    }
  };
  return (
    <div>
      <PageHeading
        title="Quickstart"
        description="Make your first identity verification request."
        action={
          <Link to="/playground" className="w-full sm:w-auto">
            <Button variant="teal" className="w-full">
              <Terminal size={15} />
              Try the playground
            </Button>
          </Link>
        }
      />
      <div className="grid gap-7 lg:grid-cols-[180px_minmax(0,720px)]">
        <aside className="flex gap-2 overflow-auto lg:sticky lg:top-24 lg:block lg:self-start">
          <span className="hidden pb-2 text-xs font-bold tracking-widest text-slate-400 lg:block">
            ON THIS PAGE
          </span>
          <a
            className="shrink-0 rounded-md px-2 py-2 text-xs text-teal lg:block"
            href="#first-request"
          >
            Your first request
          </a>
          <a
            className="shrink-0 rounded-md px-2 py-2 text-xs text-slate-500 hover:bg-slate-100 lg:block"
            href="#key-safety"
          >
            Keep your key safe
          </a>
          <a
            className="shrink-0 rounded-md px-2 py-2 text-xs text-slate-500 hover:bg-slate-100 lg:block"
            href="#responses"
          >
            Handle the response
          </a>
          <Card className="mt-6 hidden p-3 lg:block">
            <CircleHelp size={17} className="text-teal" />
            <b className="mt-2 block text-xs text-slate-700">Need a hand?</b>
            <small className="mt-1 block text-xs leading-4 text-slate-500">
              Our team can help with your integration.
            </small>
            <button
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-teal"
              onClick={() => flash("Support: hello@briteid.dev")}
            >
              Contact support <ArrowRight size={12} />
            </button>
          </Card>
        </aside>
        <article className="max-w-3xl">
          <section id="first-request" className="scroll-mt-24">
            <span className="text-xs font-bold tracking-widest text-[#76918e]">
              GETTING STARTED
            </span>
            <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-ink">
              Your first verification
            </h2>
            <p className="mt-2 text-xs leading-6 text-slate-600">
              Send requests from your backend using a BriteID API key. Start
              with a sandbox key: it returns sample identity data without
              triggering a live check.
            </p>
            <div className="my-4 flex gap-2 rounded-lg border border-[#deebe6] bg-[#f0f7f4] p-3 text-xs text-slate-600">
              <CheckCircle2 size={16} className="shrink-0 text-teal" />
              <span>
                <b>Start here.</b> Create a sandbox key from{" "}
                <Link className="text-teal underline" to="/keys">
                  API keys
                </Link>{" "}
                before you begin.
              </span>
            </div>
            <Card className="overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-2 py-1.5">
                <div className="flex gap-1">
                  {(["Node.js", "cURL"] as const).map((item) => (
                    <button
                      key={item}
                      className={`rounded px-2.5 py-1.5 text-xs ${language === item ? "bg-teal/10 font-semibold text-teal" : "text-slate-500"}`}
                      onClick={() => setLanguage(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <button
                  className="flex items-center gap-1.5 px-2 text-xs text-slate-500 hover:text-teal"
                  onClick={() => copy(code)}
                >
                  <Copy size={13} />
                  Copy
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-3 py-2 text-xs text-slate-500">
                <label>
                  Verification{" "}
                  <select
                    className="ml-2 rounded border border-slate-200 bg-white px-2 py-1.5"
                    value={kind}
                    onChange={(event) =>
                      setKind(event.target.value as VerifyKind)
                    }
                  >
                    {verificationKinds.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>
                <span>
                  POST <code className="ml-1 text-teal">{endpoints[kind]}</code>
                </span>
              </div>
              <pre className="max-h-80 overflow-auto bg-ink p-4 text-xs leading-6 text-[#c6e0d9]">
                <code>{code}</code>
              </pre>
            </Card>
            <p className="mt-3 text-xs leading-6 text-slate-600">
              Replace{" "}
              <code className="rounded bg-teal/5 px-1 text-teal">
                YOUR_BRITEID_KEY
              </code>{" "}
              with your key and send the request from a trusted server. Every
              check needs a valid{" "}
              <code className="rounded bg-teal/5 px-1 text-teal">
                requestReason
              </code>
              .
            </p>
          </section>
          <section id="key-safety" className="mt-10 scroll-mt-24">
            <span className="text-xs font-bold tracking-widest text-[#76918e]">
              SECURITY
            </span>
            <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-ink">
              Keep your key safe
            </h2>
            <p className="mt-2 text-xs leading-6 text-slate-600">
              Store API keys in environment variables or a secrets manager.
              Never embed a key in browser code, mobile apps, or public
              repositories. Give every integration only the scopes it needs.
            </p>
            <Card className="mt-3 flex items-center gap-3 p-3">
              <span className="flex items-center gap-1.5 text-xs text-slate-500">
                <i className="size-2 rounded-full bg-amber-500" />
                .env
              </span>
              <code className="min-w-0 flex-1 text-xs text-slate-600">
                BRITEID_API_KEY=br_test_your_key
              </code>
              <button
                className="text-slate-400 hover:text-teal"
                aria-label="Copy environment example"
                onClick={() => copy("BRITEID_API_KEY=br_test_your_key")}
              >
                <Copy size={14} />
              </button>
            </Card>
          </section>
          <section id="responses" className="mt-10 scroll-mt-24">
            <span className="text-xs font-bold tracking-widest text-[#76918e]">
              RESPONSES
            </span>
            <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-ink">
              Handle the response
            </h2>
            <p className="mt-2 text-xs leading-6 text-slate-600">
              Check the response status before using returned fields. Handle
              errors such as invalid keys, missing scopes, low balance, or
              service timeouts.
            </p>
            <Card className="mt-3 p-3">
              <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-800">
                <CheckCircle2 size={13} />
                200 OK
              </span>
              <pre className="mt-3 overflow-auto text-xs leading-5 text-slate-600">
                {JSON.stringify(
                  {
                    status: true,
                    data: {
                      requestId: "REQ-7C2A91B4",
                      status: "success",
                      data: { example: "…" },
                    },
                  },
                  null,
                  2,
                )}
              </pre>
            </Card>
          </section>
        </article>
      </div>
    </div>
  );
}
