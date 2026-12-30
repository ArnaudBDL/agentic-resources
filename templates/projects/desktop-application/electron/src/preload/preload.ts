import { contextBridge, ipcRenderer } from 'electron';
import { IPC_CHANNELS } from '../shared/ipc-channels';

// Pont minimal : une fonction par canal autorisé, jamais ipcRenderer brut.
contextBridge.exposeInMainWorld('api', {
  appVersion: (): Promise<string> => ipcRenderer.invoke(IPC_CHANNELS.appVersion),
});
