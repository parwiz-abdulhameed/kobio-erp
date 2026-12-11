import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppSettingsState {
  appName: string;
  appLogo: string | null;
  backgroundType: 'default' | 'image' | 'video';
  backgroundValue: string | null;
  setAppName: (name: string) => void;
  setAppLogo: (logo: string | null) => void;
  setBackground: (type: 'default' | 'image' | 'video', value: string | null) => void;
  resetBranding: () => void;
}

export const useAppSettingsStore = create<AppSettingsState>()(
  persist(
    (set) => ({
      appName: 'Kobio ERP',
      appLogo: null,
      backgroundType: 'default',
      backgroundValue: null,
      setAppName: (name) => set({ appName: name.trim() || 'Kobio ERP' }),
      setAppLogo: (logo) => set({ appLogo: logo }),
      setBackground: (type, value) => set({ backgroundType: type, backgroundValue: value }),
      resetBranding: () => set({ appName: 'Kobio ERP', appLogo: null, backgroundType: 'default', backgroundValue: null }),
    }),
    { name: 'kobio-app-settings' }
  )
);