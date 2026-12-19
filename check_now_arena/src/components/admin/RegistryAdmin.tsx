"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatMoney } from "@/lib/format";

export interface RegAdminRow { id: number; name: string; category: string; price: number; quantity: number; reserved: number; purchased: boolean; }

export default function RegistryAdmin({ seed }: { seed: RegAdminRow[] }) {
  const router = useRouter();
  const [rows, setRows] = useState(seed);

  async function toggle(item: RegAdminRow) {
    const res = await fetch("/api/admin/registry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: item.id }) });
    const data = await res.json();
    if (data.item) setRows((p) => p.map((x) => (x.id === item.id ? { ...x, purchased: data.item.purchased } : x)));
  }

  async function remove(item: RegAdminRow) {
    await fetch(`/api/admin/registry?id=${item.id}`, { method: "DELETE" });
    setRows((p) => p.filter((x) => x.id !== item.id));
    router.refresh();
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {rows.map((item) => {
        const full = item.reserved >= item.quantity;
        const pct = Math.min(100, Math.round((item.reserved / item.quantity) * 100));
        return (
          <div key={item.id} className="card p-5">
            <div className="flex items-start justify-between">
              <div>
                <span className="chip" style={{ background: "#f1e5d5", color: "#8a6a46" }}>{item.category}</span>
                <h3 className="mt-2 font-display text-xl text-[#2b2320]">{item.name}</h3>
                <p className="text-sm font-semibold text-[#b98a5e]">{formatMoney(item.price)}</p>
              </div>
              <span className={`chip ${item.purchased ? "bg-[#e4efe6] text-[#2f8f5b]" : full ? "bg-[#fbf2df] text-[#c98a1b]" : "bg-[#eee6de] text-[#7b6a5f]"}`}>
                {item.purchased ? "Purchased" : full ? "Fully reserved" : "Open"}
              </span>
            </div>
            <div className="mt-3">
              <div className="mb-1 flex justify-between text-xs text-[#9c8a7b]">
                <span>{item.reserved} reserved</span><span>of {item.quantity}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[#f1e5d5]">
                <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "#b98a5e" }} />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="btn btn-dark flex-1 py-2 text-xs" onClick={() => toggle(item)}>
                {item.purchased ? "Mark not purchased" : "Mark purchased"}
              </button>
              <button className="btn btn-ghost py-2 text-xs" onClick={() => remove(item)}>Delete</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
