"use client";

import { useState } from "react";
import { formatMoney } from "@/lib/format";

export interface RegItem {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string | null;
  price: number;
  quantity: number;
  quantityReserved: number;
  purchased: boolean;
}

export default function RegistryClient({ items: seed }: { items: RegItem[] }) {
  const [items, setItems] = useState(seed);
  const [modal, setModal] = useState<RegItem | null>(null);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  async function reserve() {
    if (!modal) return;
    setBusy(true);
    setNote(null);
    const res = await fetch("/api/registry/contribute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId: modal.id, name: name || "Anonymous", message }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) {
      setNote(data.error ?? "Something went wrong.");
      return;
    }
    setItems((prev) => prev.map((it) => (it.id === modal.id ? data.item : it)));
    setModal(null);
    setName("");
    setMessage("");
  }

  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const full = item.quantityReserved >= item.quantity;
          const pct = Math.min(100, Math.round((item.quantityReserved / item.quantity) * 100));
          return (
            <div key={item.id} className="card overflow-hidden">
              <div className="flex h-40 items-center justify-center bg-gradient-to-br from-[#f6ece0] to-[#eee0ce] text-5xl">
                {item.image ? <img src={item.image} alt="" className="h-full w-full object-cover" /> : categoryEmoji(item.category)}
              </div>
              <div className="p-5">
                <span className="chip" style={{ background: "#f1e5d5", color: "#8a6a46" }}>{item.category}</span>
                <h3 className="mt-2 font-display text-2xl text-[#2b2320]">{item.name}</h3>
                <p className="mt-1 min-h-[40px] text-sm text-[#7b6a5f]">{item.description}</p>
                <div className="mt-3 flex items-baseline justify-between">
                  <span className="text-lg font-semibold text-[#2b2320]">{formatMoney(item.price)}</span>
                  {item.quantity > 1 && (
                    <span className="text-xs text-[#9c8a7b]">{item.quantityReserved}/{item.quantity} reserved</span>
                  )}
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#f1e5d5]">
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "#b98a5e" }} />
                </div>
                <button
                  className="btn mt-4 w-full text-sm"
                  disabled={full}
                  style={full ? { background: "#e5ded5", color: "#9c8a7b", cursor: "not-allowed" } : { background: "#b98a5e", color: "#fff" }}
                  onClick={() => setModal(item)}
                >
                  {full ? "Fully gifted 🎁" : "Reserve this gift"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setModal(null)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <p className="eyebrow text-[#b98a5e]">Reserving gift</p>
            <h3 className="mt-1 font-display text-2xl text-[#2b2320]">{modal.name}</h3>
            <p className="text-sm text-[#7b6a5f]">{formatMoney(modal.price)}</p>
            <label className="label mt-4">Your name</label>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" />
            <label className="label mt-3">Message to the couple (optional)</label>
            <textarea className="input min-h-[80px]" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Can't wait to celebrate with you!" />
            {note && <p className="mt-3 text-sm text-red-600">{note}</p>}
            <div className="mt-5 flex gap-3">
              <button className="btn btn-ghost flex-1" onClick={() => setModal(null)}>Cancel</button>
              <button className="btn flex-1" style={{ background: "#b98a5e", color: "#fff" }} disabled={busy} onClick={reserve}>
                {busy ? "Reserving…" : "Reserve"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function categoryEmoji(cat: string): string {
  const map: Record<string, string> = {
    Kitchen: "🍳",
    Home: "🕯️",
    Tabletop: "🍽️",
    Travel: "🧳",
    Experiences: "✈️",
    Honeymoon: "🌊",
    Gifts: "🎁",
  };
  return map[cat] ?? "🎁";
}
