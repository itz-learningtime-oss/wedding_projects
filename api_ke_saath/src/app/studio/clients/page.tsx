import { ClientManager } from "@/features/clients/ClientManager";

export const dynamic = "force-dynamic";

export default function ClientsPage() {
  return (
    <div className="fade-in space-y-6">
      <div>
        <div className="eyebrow">Clients</div>
        <h1 className="display mt-1 text-2xl">Client directory</h1>
      </div>
      <ClientManager />
    </div>
  );
}
