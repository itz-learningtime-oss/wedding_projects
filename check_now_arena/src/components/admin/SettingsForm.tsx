"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export interface CoupleSettings {
  partnerA: string; partnerB: string; monogram: string; tagline: string; weddingDate: string; venue: string; city: string; address: string; hashtag: string; welcome: string; story: string; contactEmail: string; accent: string;
}

export default function SettingsForm({ seed }: { seed: CoupleSettings }) {
  const router = useRouter();
  const [f, setF] = useState<CoupleSettings>({ ...seed, weddingDate: seed.weddingDate.slice(0, 16) });
  const [saved, setSaved] = useState(false);

  const set = (k: keyof CoupleSettings) => (e: any) => { setF({ ...f, [k]: e.target.value }); setSaved(false); };

  async function save() {
    const payload = { ...f, weddingDate: new Date(f.weddingDate).toISOString() };
    await fetch("/api/admin/settings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    setSaved(true);
    router.refresh();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="card p-6">
        <h3 className="font-display text-xl text-[#2b2320]">The couple</h3>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Field label="Partner A (bride)" v={f.partnerA} onChange={set("partnerA")} />
          <Field label="Partner B (groom)" v={f.partnerB} onChange={set("partnerB")} />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Field label="Monogram" v={f.monogram} onChange={set("monogram")} />
          <Field label="Tagline" v={f.tagline} onChange={set("tagline")} />
        </div>
        <div className="mt-3">
          <Field label="Wedding date & time" type="datetime-local" v={f.weddingDate} onChange={set("weddingDate")} />
        </div>
        <div className="mt-3">
          <Field label="Accent colour (hex)" v={f.accent} onChange={set("accent")} />
        </div>
      </div>

      <div className="card p-6">
        <h3 className="font-display text-xl text-[#2b2320]">Venue & contact</h3>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Field label="Venue" v={f.venue} onChange={set("venue")} />
          <Field label="City" v={f.city} onChange={set("city")} />
        </div>
        <div className="mt-3">
          <Field label="Address" v={f.address} onChange={set("address")} />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Field label="Hashtag" v={f.hashtag} onChange={set("hashtag")} />
          <Field label="Contact email" v={f.contactEmail} onChange={set("contactEmail")} />
        </div>
        <div className="mt-3">
          <label className="label">Welcome message</label>
          <textarea className="input min-h-[90px]" value={f.welcome} onChange={set("welcome")} />
        </div>
      </div>

      <div className="card p-6 lg:col-span-2">
        <h3 className="font-display text-xl text-[#2b2320]">Our story</h3>
        <textarea className="input mt-4 min-h-[160px]" value={f.story} onChange={set("story")} />
        <div className="mt-4 flex items-center gap-3">
          <button className="btn btn-primary" onClick={save}>Save settings</button>
          {saved && <span className="text-sm text-[#2f8f5b]">✓ Saved — public site updated.</span>}
        </div>
      </div>
    </div>
  );
}

function Field({ label, v, onChange, type = "text" }: { label: string; v: string; onChange: (e: any) => void; type?: string }) {
  return (
    <div>
      <label className="label">{label}</label>
      <input type={type} className="input" value={v} onChange={onChange} />
    </div>
  );
}
