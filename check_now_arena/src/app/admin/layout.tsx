import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/admin";
import { getCoupleView } from "@/lib/site";
import AdminLogout from "@/components/admin/AdminLogout";

const LINKS = [
  { href: "/admin", label: "Overview", icon: "◈" },
  { href: "/admin/guests", label: "Guests & RSVPs", icon: "◉" },
  { href: "/admin/events", label: "Events", icon: "✦" },
  { href: "/admin/photos", label: "Photos & AI", icon: "❖" },
  { href: "/admin/campaigns", label: "Campaigns", icon: "✉" },
  { href: "/admin/messages", label: "Notifications", icon: "🔔" },
  { href: "/admin/registry", label: "Registry", icon: "🎁" },
  { href: "/admin/settings", label: "Site Settings", icon: "⚙" },
];

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const authed = await isAdminAuthed();
  if (!authed) redirect("/admin-login");
  const c = await getCoupleView();
  const init = `${c.partnerA[0]}${c.partnerB[0]}`;

  return (
    <div className="flex min-h-screen bg-[#f6f1ea] text-[#2b2320]">
      <aside className="fixed inset-y-0 left-0 z-30 flex w-16 flex-col bg-[#2b2320] text-white sm:w-60">
        <Link href="/admin" className="flex items-center gap-3 border-b border-white/10 px-4 py-4">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#b98a5e] text-sm font-semibold">{init}</span>
          <span className="hidden sm:block">
            <span className="block font-display text-lg leading-none">EverAfter</span>
            <span className="block text-[10px] uppercase tracking-widest text-[#d8c3aa]">Admin suite</span>
          </span>
        </Link>
        <nav className="flex-1 space-y-1 overflow-y-auto p-2 sm:p-3">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-[#e6dcd0] transition hover:bg-white/10"
            >
              <span className="w-5 text-center text-[#d8c3aa]">{l.icon}</span>
              <span className="hidden sm:inline">{l.label}</span>
            </Link>
          ))}
        </nav>
        <div className="border-t border-white/10 p-2 sm:p-3">
          <Link href="/" target="_blank" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-[#e6dcd0] hover:bg-white/10">
            <span className="w-5 text-center text-[#d8c3aa]">↗</span>
            <span className="hidden sm:inline">View website</span>
          </Link>
          <AdminLogout />
        </div>
      </aside>
      <main className="ml-16 flex-1 sm:ml-60">{children}</main>
    </div>
  );
}
