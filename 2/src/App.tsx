/**
 * WEDDING EXPERIENCE STUDIO
 * Principal Application Assembly & Creative Studio Router
 */

import React, { useState } from 'react';
import { StudioProvider, useStudio } from './context/StudioContext';
import { Header } from './components/layout/Header';
import { Sidebar, StudioView } from './components/layout/Sidebar';
import { ProjectLifecycleBar } from './components/layout/ProjectLifecycleBar';
import { DashboardView } from './components/views/DashboardView';
import { MediaLibraryView } from './components/views/MediaLibraryView';
import { ClientsView } from './components/views/ClientsView';
import { ProjectsListView } from './components/views/ProjectsListView';
import { ThemesView } from './components/views/ThemesView';
import { ExperiencePreviewView } from './components/views/ExperiencePreviewView';
import { QAAuditView } from './components/views/QAAuditView';
import { StoryDirectorView } from './components/views/StoryDirectorView';
import { SceneStudioView } from './components/views/SceneStudioView';
import { AIIntelligenceView } from './components/views/AIIntelligenceView';
import { SettingsView } from './components/views/SettingsView';
import { NewProjectModal } from './components/modals/NewProjectModal';
import { NewClientModal } from './components/modals/NewClientModal';
import { MediaInspectorModal } from './components/modals/MediaInspectorModal';
import { Loader2 } from 'lucide-react';

const StudioMain: React.FC = () => {
  const { isLoading, activeMediaAssets, statusMessage } = useStudio();
  const [currentView, setCurrentView] = useState<StudioView>('dashboard');
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [isNewClientModalOpen, setIsNewClientModalOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center text-neutral-100 gap-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 animate-pulse">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
        <div className="text-center">
          <h2 className="text-base font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
            Wedding Experience Studio
          </h2>
          <p className="text-xs text-neutral-400 mt-1">{statusMessage}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col overflow-hidden">
      {/* Top Header */}
      <Header
        onOpenNewProject={() => setIsNewProjectModalOpen(true)}
        onOpenNewClient={() => setIsNewClientModalOpen(true)}
      />

      {/* Production Lifecycle Bar */}
      <ProjectLifecycleBar />

      {/* Studio Workspace Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          currentView={currentView}
          onSelectView={setCurrentView}
          mediaCount={activeMediaAssets.length}
        />

        {/* Dynamic Main Stage */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          {currentView === 'dashboard' && (
            <DashboardView
              onNavigate={setCurrentView}
              onOpenNewProject={() => setIsNewProjectModalOpen(true)}
              onOpenNewClient={() => setIsNewClientModalOpen(true)}
            />
          )}

          {currentView === 'media' && <MediaLibraryView />}

          {currentView === 'clients' && (
            <ClientsView
              onOpenNewClient={() => setIsNewClientModalOpen(true)}
              onOpenNewProject={() => setIsNewProjectModalOpen(true)}
            />
          )}

          {currentView === 'projects' && (
            <ProjectsListView
              onOpenNewProject={() => setIsNewProjectModalOpen(true)}
              onNavigate={setCurrentView}
            />
          )}

          {currentView === 'ai_analysis' && <AIIntelligenceView />}

          {currentView === 'story' && <StoryDirectorView />}

          {currentView === 'scenes' && <SceneStudioView />}

          {currentView === 'themes' && <ThemesView />}

          {currentView === 'preview' && <ExperiencePreviewView />}

          {currentView === 'qa' && <QAAuditView />}

          {currentView === 'settings' && <SettingsView />}
        </main>
      </div>

      {/* Modals & Dialogs */}
      <NewProjectModal
        isOpen={isNewProjectModalOpen}
        onClose={() => setIsNewProjectModalOpen(false)}
        onCreated={() => setCurrentView('media')}
      />

      <NewClientModal
        isOpen={isNewClientModalOpen}
        onClose={() => setIsNewClientModalOpen(false)}
      />

      <MediaInspectorModal />
    </div>
  );
};

export default function App() {
  return (
    <StudioProvider>
      <StudioMain />
    </StudioProvider>
  );
}
