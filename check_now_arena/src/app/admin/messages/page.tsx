import { db } from "@/db";
import { messages, campaigns, guests } from "@/db/schema";
import { desc } from "drizzle-orm";
import PageHeader, { StatCard } from "@/components/admin/PageHeader";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const [msgRows, cmpRows, guestRows] = await Promise.all([
    db.select().from(messages).orderBy(desc(messages.deliveredAt)),
    db.select().from(campaigns),
    db.select().from(guests),
  ]);
  const guestName = (id: number | null) => guestRows.find((g) => g.id === id)?.name ?? "—";
  const campaignName = (id: number | null) => cmpRows.find((c) => c.id === id)?.name ?? "Direct message";
  const email = msgRows.filter((m) => m.channel === "email");
  const sms = msgRows.filter((m) => m.channel === "sms");
  const uniqueGuests = new Set(msgRows.map((m) => m.guestId)).size;

  const all = [...email, ...sms];

  return (
    <div className="p-6 sm:p-8">
      <PageHeader
        eyebrow="Delivery log"
        title="Notifications"
        desc="Every email and SMS sent through the campaign engine — who it went to, on which channel, and when."
        action={<Link href="/admin/campaigns" className="btn btn-primary text-sm">Compose a campaign</Link>}
      />
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total delivered" value={msgRows.length} />
        <StatCard label="Email" value={email.length} tone="#7a5cd6" />
        <StatCard label="SMS" value={sms.length} tone="#2f8f5b" />
        <StatCard label="Recipients reached" value={uniqueGuests} />
      </div>

      <div className="card overflow-hidden">
        <div className="max-h-[70vh] overflow-y-auto">
          <table className="tbl">
            <thead className="sticky top-0 bg-[#fbf8f4]">
              <tr>
                <th>To</th>
                <th>Channel</th>
                <th>Campaign</th>
                <th>Message</th>
                <th className="text-right">When</th>
              </tr>
            </thead>
            <tbody>
              {all.map((m) => (
                <tr key={m.id}>
                  <td>
                    <p className="font-medium">{guestName(m.guestId)}</p>
                    <p className="text-xs text-[#9c8a7b]">{m.to}</p>
                  </td>
                  <td>
                    <span className={`chip ${m.channel === "email" ? "bg-[#ece7fb] text-[#7a5cd6]" : "bg-[#e4efe6] text-[#2f8f5b]"}`}>
                      {m.channel === "email" ? "✉ Email" : "✆ SMS"}
                    </span>
                    <p className="mt-1 text-[10px] text-[#c0ada0]">via {m.provider}</p>
                  </td>
                  <td className="text-sm">{campaignName(m.campaignId)}</td>
                  <td className="max-w-[340px]">
                    {m.subject && <p className="text-xs font-semibold text-[#2b2320]">{m.subject}</p>}
                    <p className="truncate text-xs text-[#7b6a5f]">{m.body}</p>
                  </td>
                  <td className="text-right text-xs text-[#9c8a7b]">
                    {(m.deliveredAt ?? new Date()).toLocaleString()}
                  </td>
                </tr>
              ))}
              {all.length === 0 && (
                <tr><td colSpan={5} className="py-14 text-center text-[#9c8a7b]">
                  No notifications yet. <Link href="/admin/campaigns" className="text-[#b98a5e] underline">Send your first campaign</Link>.
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
