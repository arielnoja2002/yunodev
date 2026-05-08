import { contextBridge, ipcRenderer } from 'electron';

const api = {
  ping: () => ipcRenderer.invoke('ping'),
};

try {
  contextBridge.exposeInMainWorld('electron', api);
} catch (error) {
  console.error('[Preload] Failed to expose API to main world:', error);
}

export type ElectronAPI = typeof api;
