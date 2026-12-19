/**
 * WEDDING EXPERIENCE STUDIO - GLOBAL APP & REPOSITORY CONTEXT
 * Provides reactive access to Clients, Projects, Media Assets, Processing Jobs,
 * and robust auto-rehydration from IndexedDB across page reloads.
 */

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  Client,
  Project,
  MediaAsset,
  JobState,
  ProjectStatus,
  User,
  EventType,
  ExperiencePreset,
  VisualStylePreset,
} from '../types';
import { studioDb } from '../services/storage/indexedDb';
import { MediaProcessor } from '../services/media/mediaProcessor';
import { BUILTIN_THEMES } from '../services/themes/themeRegistry';

interface StudioContextType {
  user: User;
  clients: Client[];
  projects: Project[];
  activeProject: Project | null;
  activeMediaAssets: MediaAsset[];
  activeJob: JobState | null;
  selectedAsset: MediaAsset | null;
  isLoading: boolean;
  statusMessage: string;

  // Actions
  setActiveProjectId: (id: string | null) => Promise<void>;
  setSelectedAsset: (asset: MediaAsset | null) => void;
  createClient: (client: Omit<Client, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Client>;
  createProject: (params: {
    clientId: string;
    name: string;
    type: EventType;
    eventDate: string;
    partner1?: string;
    partner2?: string;
    location?: string;
    additionalInfo?: string;
    experiencePreset: ExperiencePreset;
    visualStyle: VisualStylePreset;
  }) => Promise<Project>;
  updateProjectStatus: (projectId: string, status: ProjectStatus) => Promise<void>;
  importMediaFiles: (files: File[]) => Promise<void>;
  deleteMediaAsset: (assetId: string) => Promise<void>;
  refreshActiveProjectMedia: () => Promise<void>;
}

const StudioContext = createContext<StudioContextType | undefined>(undefined);

const DEFAULT_USER: User = {
  id: 'usr_creative_director_1',
  name: 'Creative Director',
  email: 'director@weddingexperience.studio',
  role: 'creative_director',
  createdAt: new Date().toISOString(),
  settings: {
    theme: 'dark',
    notifications: true,
    autoQualityAnalysis: true,
  },
};

export const StudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user] = useState<User>(DEFAULT_USER);
  const [clients, setClients] = useState<Client[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveProjectIdState] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeMediaAssets, setActiveMediaAssets] = useState<MediaAsset[]>([]);
  const [selectedAsset, setSelectedAsset] = useState<MediaAsset | null>(null);
  const [activeJob, setActiveJob] = useState<JobState | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [statusMessage, setStatusMessage] = useState<string>('Initializing Studio Database...');

  // Initialize data on mount
  useEffect(() => {
    async function loadInitialData() {
      try {
        const storedClients = await studioDb.getAllClients();
        const storedProjects = await studioDb.getAllProjects();

        // Seed demo client if completely empty (First Experience - Section 62)
        if (storedClients.length === 0) {
          const defaultClient: Client = {
            id: 'client_demo_1',
            name: 'Elena & Alexander Rostova',
            email: 'alexander.elena@domain.com',
            phone: '+1 (555) 234-5678',
            notes: 'High-end destination wedding in Lake Como, Italy. Desires opulent editorial tone.',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            projectCount: 1,
          };
          await studioDb.saveClient(defaultClient);
          storedClients.push(defaultClient);

          const defaultProject: Project = {
            id: 'proj_demo_como',
            clientId: defaultClient.id,
            name: 'A Lake Como Reverie',
            type: 'Wedding',
            status: 'NEW',
            eventDate: '2026-06-20',
            coupleNames: {
              partner1: 'Elena Vance',
              partner2: 'Alexander Thorne',
            },
            location: 'Villa Balbianello, Lake Como, Italy',
            additionalInfo: 'Outdoor sunset vows overlooking alpine waters followed by candlelit villa banquet.',
            experiencePreset: 'Cinematic Journey',
            visualStyle: 'Luxury',
            creatorControls: {
              cinematicIntensity: 85,
              threeDIntensity: 70,
              minimalism: 50,
              emotionalPacing: 88,
              luxuryLevel: 90,
              animationSpeed: 'balanced',
            },
            settings: {
              allowClientComments: true,
              passwordProtected: false,
              reducedMotionFallback: true,
              adaptiveStreaming: true,
              audioEnabled: true,
            },
            themeId: BUILTIN_THEMES.Luxury.id,
            publishStatus: 'draft',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            mediaCount: { photos: 0, videos: 0, totalSize: 0 },
          };
          await studioDb.saveProject(defaultProject);
          storedProjects.push(defaultProject);
        }

        setClients(storedClients);
        setProjects(storedProjects);

        // Select the first project if available or from localStorage
        const savedActiveId = localStorage.getItem('wes_active_project_id');
        const targetId = savedActiveId && storedProjects.some((p) => p.id === savedActiveId)
          ? savedActiveId
          : storedProjects[0]?.id || null;

        if (targetId) {
          await selectProjectInternal(targetId);
        }
      } catch (err) {
        console.error('Failed to load initial studio data:', err);
      } finally {
        setIsLoading(false);
        setStatusMessage('Ready');
      }
    }

    loadInitialData();
  }, []);

  const selectProjectInternal = async (projectId: string | null) => {
    setActiveProjectIdState(projectId);
    if (!projectId) {
      setActiveProject(null);
      setActiveMediaAssets([]);
      setSelectedAsset(null);
      localStorage.removeItem('wes_active_project_id');
      return;
    }

    localStorage.setItem('wes_active_project_id', projectId);
    const proj = await studioDb.getProject(projectId);
    setActiveProject(proj);

    if (proj) {
      await loadProjectAssets(projectId);
    }
  };

  const loadProjectAssets = async (projectId: string) => {
    const rawAssets = await studioDb.getMediaAssetsByProject(projectId);

    // Rehydrate blob object URLs so browser can play video/show original even after page reload
    const rehydrated = await Promise.all(
      rawAssets.map(async (asset) => {
        try {
          const blob = await studioDb.getMediaBlob(asset.id);
          if (blob) {
            return {
              ...asset,
              originalUrl: URL.createObjectURL(blob),
            };
          }
        } catch {
          // fallback to whatever was recorded
        }
        return asset;
      })
    );

    setActiveMediaAssets(rehydrated);
  };

  const setActiveProjectId = async (id: string | null) => {
    await selectProjectInternal(id);
  };

  const createClient = async (clientData: Omit<Client, 'id' | 'createdAt' | 'updatedAt'>): Promise<Client> => {
    const newClient: Client = {
      ...clientData,
      id: `client_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      projectCount: 0,
    };
    await studioDb.saveClient(newClient);
    setClients((prev) => [newClient, ...prev]);
    return newClient;
  };

  const createProject = async (params: {
    clientId: string;
    name: string;
    type: EventType;
    eventDate: string;
    partner1?: string;
    partner2?: string;
    location?: string;
    additionalInfo?: string;
    experiencePreset: ExperiencePreset;
    visualStyle: VisualStylePreset;
  }): Promise<Project> => {
    const newProject: Project = {
      id: `proj_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      clientId: params.clientId,
      name: params.name,
      type: params.type,
      status: 'NEW',
      eventDate: params.eventDate,
      coupleNames:
        params.partner1 && params.partner2
          ? { partner1: params.partner1, partner2: params.partner2 }
          : undefined,
      location: params.location,
      additionalInfo: params.additionalInfo,
      experiencePreset: params.experiencePreset,
      visualStyle: params.visualStyle,
      creatorControls: {
        cinematicIntensity: 80,
        threeDIntensity: 70,
        minimalism: 50,
        emotionalPacing: 80,
        luxuryLevel: 85,
        animationSpeed: 'balanced',
      },
      settings: {
        allowClientComments: true,
        passwordProtected: false,
        reducedMotionFallback: true,
        adaptiveStreaming: true,
        audioEnabled: true,
      },
      themeId: BUILTIN_THEMES[params.visualStyle]?.id || BUILTIN_THEMES.Cinematic.id,
      publishStatus: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      mediaCount: { photos: 0, videos: 0, totalSize: 0 },
    };

    await studioDb.saveProject(newProject);
    setProjects((prev) => [newProject, ...prev]);

    // Update client's project count
    const client = clients.find((c) => c.id === params.clientId);
    if (client) {
      const updatedClient = {
        ...client,
        projectCount: (client.projectCount || 0) + 1,
        updatedAt: new Date().toISOString(),
      };
      await studioDb.saveClient(updatedClient);
      setClients((prev) => prev.map((c) => (c.id === client.id ? updatedClient : c)));
    }

    await selectProjectInternal(newProject.id);
    return newProject;
  };

  const updateProjectStatus = async (projectId: string, status: ProjectStatus) => {
    const proj = await studioDb.getProject(projectId);
    if (!proj) return;

    const updated = {
      ...proj,
      status,
      updatedAt: new Date().toISOString(),
    };

    await studioDb.saveProject(updated);
    setProjects((prev) => prev.map((p) => (p.id === projectId ? updated : p)));
    if (activeProject?.id === projectId) {
      setActiveProject(updated);
    }
  };

  const importMediaFiles = async (files: File[]) => {
    if (!activeProject) {
      throw new Error('No active project selected for media import');
    }

    const projectId = activeProject.id;
    const totalFiles = files.length;
    if (totalFiles === 0) return;

    // Set project status to IMPORTING then PROCESSING
    await updateProjectStatus(projectId, 'IMPORTING');

    const job: JobState = {
      id: `job_${Date.now()}`,
      projectId,
      type: 'media_import',
      status: 'running',
      progress: 0,
      currentStep: 'Importing raw media files...',
      totalItems: totalFiles,
      completedItems: 0,
      errorMessages: [],
      startedAt: new Date().toISOString(),
    };
    setActiveJob(job);

    const processedList: MediaAsset[] = [];
    let photoCount = 0;
    let videoCount = 0;
    let totalSize = 0;

    for (let i = 0; i < totalFiles; i++) {
      const file = files[i];
      try {
        job.completedItems = i + 1;
        job.progress = Math.round(((i + 1) / totalFiles) * 100);
        job.currentStep = `Extracting metadata & generating thumbnail: ${file.name} (${i + 1}/${totalFiles})`;
        setActiveJob({ ...job });

        const { asset, blob } = await MediaProcessor.processFile(file, projectId);
        await studioDb.saveMediaAsset(asset, blob);
        processedList.push(asset);

        totalSize += file.size;
        if (asset.type === 'photo') photoCount++;
        else videoCount++;
      } catch (err: any) {
        console.error(`Error processing file ${file.name}:`, err);
        job.errorMessages.push(`Failed ${file.name}: ${err.message || 'unknown error'}`);
      }
    }

    // Run duplicate detection check across all assets
    const allAssets = [...activeMediaAssets, ...processedList];
    const { updatedAssets } = MediaProcessor.detectDuplicates(allAssets);

    // Persist any duplicate flags
    for (const a of updatedAssets) {
      if (a.duplicateGroupId) {
        await studioDb.saveMediaAsset(a);
      }
    }

    setActiveMediaAssets(updatedAssets);

    // Update project media counts and status
    const currentCounts = activeProject.mediaCount || { photos: 0, videos: 0, totalSize: 0 };
    const updatedProject: Project = {
      ...activeProject,
      status: 'MEDIA_READY',
      mediaCount: {
        photos: currentCounts.photos + photoCount,
        videos: currentCounts.videos + videoCount,
        totalSize: currentCounts.totalSize + totalSize,
      },
      updatedAt: new Date().toISOString(),
    };

    await studioDb.saveProject(updatedProject);
    setActiveProject(updatedProject);
    setProjects((prev) => prev.map((p) => (p.id === projectId ? updatedProject : p)));

    job.status = 'completed';
    job.progress = 100;
    job.currentStep = `Successfully processed ${processedList.length} assets. Media is ready for AI analysis.`;
    job.completedAt = new Date().toISOString();
    setActiveJob({ ...job });
  };

  const deleteMediaAsset = async (assetId: string) => {
    await studioDb.deleteMediaAsset(assetId);
    setActiveMediaAssets((prev) => prev.filter((a) => a.id !== assetId));
    if (selectedAsset?.id === assetId) {
      setSelectedAsset(null);
    }
  };

  const refreshActiveProjectMedia = async () => {
    if (activeProject) {
      await loadProjectAssets(activeProject.id);
    }
  };

  return (
    <StudioContext.Provider
      value={{
        user,
        clients,
        projects,
        activeProject,
        activeMediaAssets,
        activeJob,
        selectedAsset,
        isLoading,
        statusMessage,
        setActiveProjectId,
        setSelectedAsset,
        createClient,
        createProject,
        updateProjectStatus,
        importMediaFiles,
        deleteMediaAsset,
        refreshActiveProjectMedia,
      }}
    >
      {children}
    </StudioContext.Provider>
  );
};

export const useStudio = () => {
  const context = useContext(StudioContext);
  if (!context) {
    throw new Error('useStudio must be used within a StudioProvider');
  }
  return context;
};
