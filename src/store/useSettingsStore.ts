import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CustomWordPack } from '../types';

interface SettingsState {
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  darkTheme: boolean;
  language: 'ka' | 'en';
  defaultTimerDuration: number;
  customPacks: CustomWordPack[];
  isProUser: boolean;
  familySafeMode: boolean;

  toggleSound: () => void;
  toggleVibration: () => void;
  toggleDarkTheme: () => void;
  toggleFamilySafeMode: () => void;
  setDefaultTimerDuration: (seconds: number) => void;
  addCustomPack: (pack: Omit<CustomWordPack, 'id' | 'createdAt'>) => void;
  removeCustomPack: (id: string) => void;
  setProUser: (isPro: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      soundEnabled: true,
      vibrationEnabled: true,
      darkTheme: true,
      language: 'ka',
      defaultTimerDuration: 60,
      customPacks: [],
      isProUser: false,
      familySafeMode: false,

      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      toggleVibration: () => set((state) => ({ vibrationEnabled: !state.vibrationEnabled })),
      toggleDarkTheme: () => set((state) => ({ darkTheme: !state.darkTheme })),
      toggleFamilySafeMode: () => set((state) => ({ familySafeMode: !state.familySafeMode })),
      setDefaultTimerDuration: (seconds) => set({ defaultTimerDuration: seconds }),
      setProUser: (isPro) => set({ isProUser: isPro }),
      
      addCustomPack: (packData) =>
        set((state) => ({
          customPacks: [
            ...state.customPacks,
            {
              ...packData,
              id: `custom-${Date.now()}`,
              createdAt: Date.now()
            }
          ]
        })),

      removeCustomPack: (id) =>
        set((state) => ({
          customPacks: state.customPacks.filter((p) => p.id !== id)
        }))
    }),
    {
      name: 'party_games_settings'
    }
  )
);
