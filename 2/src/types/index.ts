/**
 * WEDDING EXPERIENCE STUDIO - CORE DATA ARCHITECTURE
 * Comprehensive types reflecting the Master Specification (Sections 9, 10, 14, 25, 33, 47)
 */

export type ProjectStatus =
  | 'NEW'
  | 'IMPORTING'
  | 'PROCESSING'
  | 'ANALYZING'
  | 'MEDIA_READY'
  | 'STORY_GENERATING'
  | 'STORY_REVIEW'
  | 'STORY_APPROVED'
  | 'EXPERIENCE_GENERATING'
  | 'PREVIEW'
  | 'QA'
  | 'READY_TO_PUBLISH'
  | 'PUBLISHED'
  | 'ARCHIVED';

export type UserRole = 'studio_owner' | 'creative_director' | 'lead_editor' | 'guest_client';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: string;
  settings: {
    theme: 'dark' | 'light' | 'system';
    notifications: boolean;
    autoQualityAnalysis: boolean;
  };
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  notes?: string;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
  projectCount?: number;
}

export type EventType =
  | 'Wedding'
  | 'Engagement'
  | 'Anniversary'
  | 'Luxury Event'
  | 'Memorial'
  | 'Travel Memory'
  | 'Custom';

export type ExperiencePreset =
  | 'Cinematic Journey'
  | 'Luxury Memory Album'
  | 'Interactive Story'
  | 'Custom';

export type VisualStylePreset =
  | 'Cinematic'
  | 'Luxury'
  | 'Royal'
  | 'Dream'
  | 'Modern'
  | 'Heritage'
  | 'Custom';

export interface CreatorControls {
  cinematicIntensity: number; // 0 - 100
  threeDIntensity: number; // 0 - 100
  minimalism: number; // 0 - 100
  emotionalPacing: number; // 0 - 100
  luxuryLevel: number; // 0 - 100
  animationSpeed: 'gentle' | 'balanced' | 'dynamic';
}

export interface ProjectSettings {
  allowClientComments: boolean;
  passwordProtected: boolean;
  accessPassword?: string;
  reducedMotionFallback: boolean;
  adaptiveStreaming: boolean;
  audioEnabled: boolean;
}

export interface Project {
  id: string;
  clientId: string;
  name: string;
  type: EventType;
  status: ProjectStatus;
  eventDate: string;
  coupleNames?: {
    partner1: string;
    partner2: string;
  };
  location?: string;
  additionalInfo?: string;
  experiencePreset: ExperiencePreset;
  visualStyle: VisualStylePreset;
  creatorControls: CreatorControls;
  settings: ProjectSettings;
  themeId?: string;
  storyId?: string;
  experienceId?: string;
  publishStatus: 'unpublished' | 'draft' | 'published';
  publicUrl?: string;
  privatePreviewUrl?: string;
  createdAt: string;
  updatedAt: string;
  mediaCount?: {
    photos: number;
    videos: number;
    totalSize: number;
  };
}

export type MediaType = 'photo' | 'video';

export type QualityTier =
  | 'Recommended'
  | 'Usable'
  | 'Low Quality'
  | 'Duplicate'
  | 'Rejected';

export interface MediaMetadata {
  fileName: string;
  fileSize: number;
  mimeType: string;
  width: number;
  height: number;
  aspectRatio: number;
  orientation: 'landscape' | 'portrait' | 'square';
  captureDate?: string;
  cameraMake?: string;
  cameraModel?: string;
  focalLength?: string;
  iso?: number;
  exposureTime?: string;
  // Video specific
  duration?: number; // in seconds
  frameRate?: number;
  videoCodec?: string;
  resolutionLabel?: string; // '4K' | '1080p' | '720p'
}

export interface SemanticAnalysis {
  peopleCount: number;
  detectedEmotion?: 'Joy' | 'Romance' | 'Celebration' | 'Solemn' | 'Serene' | 'Intimate' | 'Ecstatic';
  lightingQuality: 'Natural' | 'Golden Hour' | 'Ambient' | 'Flash' | 'Low Light';
  identifiedEvent?: string; // 'Ceremony', 'Reception', 'Portraits', 'First Dance'
  dominantColors: string[];
  visualTags: string[];
  confidence: number;
  whyRecommended?: string;
}

export interface MediaAsset {
  id: string;
  projectId: string;
  type: MediaType;
  originalUrl: string; // Object URL or remote storage URL
  thumbnailUrl: string;
  previewUrl?: string;
  storageKey?: string; // Persistent IDB key
  metadata: MediaMetadata;
  hash: string; // SHA-256 or fast content hash
  phash?: string; // Perceptual hash for visual similarity
  qualityScore: number; // 0 - 100
  compositionScore: number; // 0 - 100
  emotionalScore: number; // 0 - 100
  importanceScore: number; // 0 - 100
  qualityTier: QualityTier;
  analysisStatus: 'pending' | 'processing' | 'completed' | 'failed';
  semanticAnalysis?: SemanticAnalysis;
  duplicateGroupId?: string;
  isFavorite?: boolean;
  isExcluded?: boolean;
  assignedChapterId?: string;
  assignedSceneId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Person {
  id: string;
  projectId: string;
  name: string;
  aliases: string[];
  faceReferences: string[]; // assetIds
  confidence: number;
  role: 'Bride' | 'Groom' | 'Family' | 'Close Friend' | 'Officiant' | 'Guest' | 'Unknown';
}

export interface EventCluster {
  id: string;
  projectId: string;
  name: string;
  description: string;
  assetIds: string[];
  confidence: number;
  startDate?: string;
  endDate?: string;
}

export interface Chapter {
  id: string;
  storyId: string;
  title: string;
  subtitle?: string;
  purpose: string;
  assetIds: string[];
  sceneIds: string[];
  order: number;
  durationEstimateSeconds: number;
  emotionalTone: string;
  isApproved: boolean;
}

export interface Story {
  id: string;
  projectId: string;
  title: string;
  description: string;
  conceptStatement: string;
  chapters: Chapter[];
  status: 'draft' | 'ai_proposed' | 'approved' | 'locked';
  version: number;
  createdAt: string;
  updatedAt: string;
}

export type SceneTemplateId =
  | 'CinematicHero'
  | 'PhotoTunnel'
  | 'PhotoWall'
  | 'PhotoStack'
  | 'MemorySpiral'
  | 'MemoryCloud'
  | 'PhotoRain'
  | 'FloatingMemories'
  | 'CinematicPortrait'
  | 'PhotoToVideo'
  | 'VideoToPhoto'
  | 'Timeline'
  | 'FamilyConstellation'
  | 'Gallery'
  | 'FinalMemory';

export interface SceneTransition {
  type: 'dissolve' | 'camera_push' | 'curtain' | 'portal' | 'light_leak' | 'fade_black';
  durationMs: number;
}

export interface SceneCameraMovement {
  type: 'slowPush' | 'orbit' | 'pan' | 'droneRise' | 'static' | 'floatingParallax';
  speed: number;
}

export interface SceneConfiguration {
  templateId: SceneTemplateId;
  camera: SceneCameraMovement;
  transition: SceneTransition;
  lightingPreset: 'warm_candle' | 'daylight_soft' | 'dramatic_spot' | 'golden_sunset';
  particleDensity: 'none' | 'subtle_dust' | 'golden_sparkles' | 'rose_petals';
  headlineText?: string;
  bodyText?: string;
  customProps?: Record<string, any>;
}

export interface Scene {
  id: string;
  chapterId: string;
  templateId: SceneTemplateId;
  assetIds: string[];
  videoIds: string[];
  configuration: SceneConfiguration;
  durationSeconds: number;
  order: number;
}

export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  accent: string;
  textPrimary: string;
  textMuted: string;
  borderSubtle: string;
}

export interface Theme {
  id: string;
  name: VisualStylePreset;
  description: string;
  colors: ThemeColors;
  typography: {
    headingFont: string;
    bodyFont: string;
    headingScale: number;
  };
  lighting: {
    ambientColor: string;
    keyLightIntensity: number;
  };
  transitions: {
    defaultDuration: number;
    style: 'cinematic_blur' | 'cross_fade' | 'camera_zoom';
  };
}

export interface QAReport {
  id: string;
  projectId: string;
  score: number; // 0 - 100
  evaluatedAt: string;
  checks: {
    category: 'assets' | 'performance' | 'visual' | 'mobile' | 'accessibility';
    name: string;
    status: 'pass' | 'warning' | 'fail';
    message: string;
    details?: string;
  }[];
  missingAssets: string[];
  totalMemoryEstimateMb: number;
  isReadyToPublish: boolean;
}

export interface JobState {
  id: string;
  projectId: string;
  type: 'media_import' | 'thumbnail_generation' | 'ai_analysis' | 'story_build' | 'qa_check' | 'publish_bundle';
  status: 'idle' | 'running' | 'completed' | 'failed' | 'cancelled';
  progress: number; // 0 - 100
  currentStep: string;
  totalItems: number;
  completedItems: number;
  errorMessages: string[];
  startedAt?: string;
  completedAt?: string;
}
