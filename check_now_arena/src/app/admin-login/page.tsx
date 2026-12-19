"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit() {
    setBusy(true);
    setErr(null);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: pw }),
    });
    setBusy(false);
    if (res.ok) router.push("/admin");
    else setErr("That password didn't work. Try again.");
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#fbf8f4] px-6">
      <div className="w-full max-w-md">
        <div className="card p-8 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#b98a5e] font-display text-xl text-white">
            EA
          </div>
          <h1 className="mt-4 font-display text-3xl text-[#2b2320]">Admin Suite</h1>
          <p className="mt-1 text-sm text-[#7b6a5f]">Sign in to manage the wedding — guests, events, photos, registry and campaigns.</p>
          <input
            type="password"
            className="input mt-6 text-center"
            placeholder="Admin password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />
          {err && <p className="mt-3 text-sm text-red-600">{err}</p>}
          <button className="btn btn-primary mt-4 w-full" onClick={submit} disabled={busy || !pw}>
            {busy ? "Signing in…" : "Enter dashboard"}
          </button>
          <p className="mt-4 text-xs text-[#9c8a7b]">
            Default password: <code className="rounded bg-[#f1e5d5] px-1.5 py-0.5">everafter</code>
          </p>
          <Link href="/" className="mt-4 block text-sm text-[#b98a5e] hover:underline">← Back to wedding site</Link>
        </div>
      </div>
    </main>
  );
}
