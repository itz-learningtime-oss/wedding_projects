/**
 * WEDDING EXPERIENCE STUDIO - PERSISTENCE ENGINE (INDEXEDDB)
 * High-performance browser storage handling structured records & binary blobs (photos/videos)
 * Adheres to Section 102 & Milestone 1 requirements (survives page refresh & restart)
 */

import { Client, Project, MediaAsset, Story, Scene, QAReport } from '../../types';

const DB_NAME = 'WeddingExperienceStudioDB';
const DB_VERSION = 1;

export class StudioDatabase {
  private dbPromise: Promise<IDBDatabase> | null = null;

  constructor() {
    this.init();
  }

  private init(): Promise<IDBDatabase> {
    if (!this.dbPromise) {
      this.dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
        if (typeof indexedDB === 'undefined') {
          reject(new Error('IndexedDB is not supported in this environment'));
          return;
        }

        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) => {
          const db = (event.target as IDBOpenDBRequest).result;

          // Clients
          if (!db.objectStoreNames.contains('clients')) {
            const clientStore = db.createObjectStore('clients', { keyPath: 'id' });
            clientStore.createIndex('by_createdAt', 'createdAt');
          }

          // Projects
          if (!db.objectStoreNames.contains('projects')) {
            const projectStore = db.createObjectStore('projects', { keyPath: 'id' });
            projectStore.createIndex('by_clientId', 'clientId');
            projectStore.createIndex('by_status', 'status');
            projectStore.createIndex('by_updatedAt', 'updatedAt');
          }

          // Media Assets (stores metadata + binary Blob)
          if (!db.objectStoreNames.contains('media_assets')) {
            const mediaStore = db.createObjectStore('media_assets', { keyPath: 'id' });
            mediaStore.createIndex('by_projectId', 'projectId');
            mediaStore.createIndex('by_type', 'type');
            mediaStore.createIndex('by_qualityTier', 'qualityTier');
          }

          // Binary Blobs separate store for efficient loading
          if (!db.objectStoreNames.contains('media_blobs')) {
            db.createObjectStore('media_blobs', { keyPath: 'id' });
          }

          // Stories
          if (!db.objectStoreNames.contains('stories')) {
            const storyStore = db.createObjectStore('stories', { keyPath: 'id' });
            storyStore.createIndex('by_projectId', 'projectId');
          }

          // Scenes
          if (!db.objectStoreNames.contains('scenes')) {
            const sceneStore = db.createObjectStore('scenes', { keyPath: 'id' });
            sceneStore.createIndex('by_chapterId', 'chapterId');
          }

          // QA Reports
          if (!db.objectStoreNames.contains('qa_reports')) {
            const qaStore = db.createObjectStore('qa_reports', { keyPath: 'id' });
            qaStore.createIndex('by_projectId', 'projectId');
          }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
    }
    return this.dbPromise;
  }

  // --- CLIENTS ---
  async getAllClients(): Promise<Client[]> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('clients', 'readonly');
      const store = tx.objectStore('clients');
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async saveClient(client: Client): Promise<void> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('clients', 'readwrite');
      const store = tx.objectStore('clients');
      const req = store.put(client);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async deleteClient(clientId: string): Promise<void> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(['clients', 'projects'], 'readwrite');
      tx.objectStore('clients').delete(clientId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  // --- PROJECTS ---
  async getAllProjects(): Promise<Project[]> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('projects', 'readonly');
      const store = tx.objectStore('projects');
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async getProject(projectId: string): Promise<Project | null> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('projects', 'readonly');
      const store = tx.objectStore('projects');
      const req = store.get(projectId);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async saveProject(project: Project): Promise<void> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('projects', 'readwrite');
      const store = tx.objectStore('projects');
      const req = store.put(project);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async deleteProject(projectId: string): Promise<void> {
    const db = await this.init();
    const assets = await this.getMediaAssetsByProject(projectId);

    return new Promise((resolve, reject) => {
      const tx = db.transaction(['projects', 'media_assets', 'media_blobs'], 'readwrite');
      tx.objectStore('projects').delete(projectId);

      const mediaStore = tx.objectStore('media_assets');
      const blobStore = tx.objectStore('media_blobs');
      for (const asset of assets) {
        mediaStore.delete(asset.id);
        blobStore.delete(asset.id);
      }

      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  // --- MEDIA ASSETS & BLOBS ---
  async saveMediaAsset(asset: MediaAsset, blob?: Blob): Promise<void> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const stores = blob ? ['media_assets', 'media_blobs'] : ['media_assets'];
      const tx = db.transaction(stores, 'readwrite');
      tx.objectStore('media_assets').put(asset);

      if (blob) {
        tx.objectStore('media_blobs').put({ id: asset.id, blob });
      }

      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async getMediaAssetsByProject(projectId: string): Promise<MediaAsset[]> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('media_assets', 'readonly');
      const store = tx.objectStore('media_assets');
      const index = store.index('by_projectId');
      const req = index.getAll(projectId);
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async getMediaBlob(assetId: string): Promise<Blob | null> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('media_blobs', 'readonly');
      const store = tx.objectStore('media_blobs');
      const req = store.get(assetId);
      req.onsuccess = () => resolve(req.result ? req.result.blob : null);
      req.onerror = () => reject(req.error);
    });
  }

  async deleteMediaAsset(assetId: string): Promise<void> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(['media_assets', 'media_blobs'], 'readwrite');
      tx.objectStore('media_assets').delete(assetId);
      tx.objectStore('media_blobs').delete(assetId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }
}

export const studioDb = new StudioDatabase();
