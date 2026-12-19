import React from 'react';
import { useStudio } from '../../context/StudioContext';
import { Users, Plus, Mail, Phone, Calendar, FolderKanban, FileText } from 'lucide-react';

interface ClientsViewProps {
  onOpenNewClient: () => void;
  onOpenNewProject: () => void;
}

export const ClientsView: React.FC<ClientsViewProps> = ({ onOpenNewClient, onOpenNewProject }) => {
  const { clients, projects } = useStudio();

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-neutral-950">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800/80 pb-6">
        <div>
          <h2 className="text-xl font-bold text-neutral-100" style={{ fontFamily: 'var(--font-display)' }}>
            Client Accounts & Relationships
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            Section 54 Project Isolation: Each client's media, stories, and published experiences remain strictly segregated.
          </p>
        </div>

        <button
          onClick={onOpenNewClient}
          className="px-4 py-2 rounded-lg text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 transition shadow-sm shadow-amber-500/20 flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Client</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {clients.map((client) => {
          const clientProjects = projects.filter((p) => p.clientId === client.id);

          return (
            <div
              key={client.id}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 hover:border-neutral-700 transition flex flex-col justify-between shadow-md"
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 font-bold text-sm">
                    {client.name.substring(0, 2).toUpperCase()}
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-neutral-800 text-neutral-300 border border-neutral-700">
                    {clientProjects.length} {clientProjects.length === 1 ? 'Project' : 'Projects'}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-neutral-100">{client.name}</h3>
                <p className="text-[11px] text-neutral-500">ID: {client.id}</p>

                <div className="mt-4 space-y-2 text-xs text-neutral-300">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-neutral-500" />
                    <span className="truncate">{client.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-neutral-500" />
                    <span>{client.phone}</span>
                  </div>
                </div>

                {client.notes && (
                  <div className="mt-3.5 p-2.5 rounded-lg bg-neutral-950 border border-neutral-800/80 text-[11px] text-neutral-400">
                    <p className="line-clamp-2 italic font-serif">"{client.notes}"</p>
                  </div>
                )}
              </div>

              <div className="mt-5 pt-3 border-t border-neutral-800 flex items-center justify-between">
                <span className="text-[10px] text-neutral-500">
                  Created {new Date(client.createdAt).toLocaleDateString()}
                </span>
                <button
                  onClick={onOpenNewProject}
                  className="text-xs font-medium text-amber-400 hover:text-amber-300 flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Project</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
