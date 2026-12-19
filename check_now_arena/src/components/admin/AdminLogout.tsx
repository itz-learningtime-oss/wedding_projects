"use client";

import { useRouter } from "next/navigation";

export default function AdminLogout() {
  const router = useRouter();
  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.push("/admin-login");
    router.refresh();
  }
  return (
    <button onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-[#d8c3aa] transition hover:bg-white/5">
      <span className="w-5 text-center">⎋</span> Sign out
    </button>
  );
}
