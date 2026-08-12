import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useSettingsStore } from './useSettingsStore';

export interface UserAccount {
  id: string;
  email: string;
  name: string;
  picture?: string;
  isPro: boolean;
  proExpiresAt?: number; // timestamp in ms; if undefined/0 and isPro is true, lifetime PRO
  referralCode: string;
  referralsCount: number;
  purchaseDate?: string;
  flittTxId?: string;
  createdAt: string;
}

interface AuthState {
  currentUser: UserAccount | null;
  allUsers: UserAccount[];
  
  loginWithGoogle: (email: string, name: string, picture?: string, googleSub?: string) => void;
  logout: () => void;
  grantProStatus: (userId: string, durationDays?: number, flittTxId?: string) => void;
  redeemReferralCode: (code: string) => { success: boolean; message: string };
  revokeProStatus: (userId: string) => void;
  checkProStatusValidity: () => boolean;
}

const INITIAL_USERS: UserAccount[] = [
  {
    id: 'usr-1',
    email: 'lasha.dev@gmail.com',
    name: 'ლაშა',
    isPro: true,
    referralCode: 'SUFRA-REF-LASHA',
    referralsCount: 2,
    purchaseDate: new Date().toLocaleDateString('ka-GE'),
    flittTxId: 'FLT-982410',
    createdAt: new Date().toLocaleDateString('ka-GE')
  }
];

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      allUsers: INITIAL_USERS,

      loginWithGoogle: (email: string, name: string, picture?: string, googleSub?: string) => {
        const cleanEmail = email.trim().toLowerCase();
        const existing = get().allUsers.find((u) => u.email.toLowerCase() === cleanEmail);
        
        let user: UserAccount;
        if (existing) {
          user = { ...existing, picture: picture || existing.picture };
          set({ currentUser: user });
        } else {
          const userId = googleSub ? `google-${googleSub}` : `usr-${Date.now()}`;
          user = {
            id: userId,
            email: cleanEmail,
            name: name.trim() || cleanEmail.split('@')[0],
            picture,
            isPro: false,
            referralCode: `SUFRA-${Math.floor(100000 + Math.random() * 900000)}`,
            referralsCount: 0,
            createdAt: new Date().toLocaleDateString('ka-GE')
          };
          set((state) => ({
            currentUser: user,
            allUsers: [...state.allUsers.filter((u) => u.email.toLowerCase() !== cleanEmail), user]
          }));
        }

        // Sync global settings store
        if (user.isPro) {
          const isValid = !user.proExpiresAt || user.proExpiresAt > Date.now();
          useSettingsStore.getState().setProUser(isValid);
        }
      },

      logout: () => {
        set({ currentUser: null });
        useSettingsStore.getState().setProUser(false);
      },

      grantProStatus: (userId: string, durationDays?: number, flittTxId?: string) => {
        const now = new Date().toLocaleDateString('ka-GE') + ' ' + new Date().toLocaleTimeString('ka-GE', { hour: '2-digit', minute: '2-digit' });
        const tx = flittTxId || `FLT-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
        const expiresAt = durationDays ? Date.now() + durationDays * 86400 * 1000 : undefined;

        set((state) => {
          const updatedUsers = state.allUsers.map((u) => {
            if (u.id === userId) {
              return { ...u, isPro: true, proExpiresAt: expiresAt, purchaseDate: now, flittTxId: tx };
            }
            return u;
          });
          const updatedCurrent = state.currentUser?.id === userId
            ? { ...state.currentUser, isPro: true, proExpiresAt: expiresAt, purchaseDate: now, flittTxId: tx }
            : state.currentUser;

          useSettingsStore.getState().setProUser(true);
          return { allUsers: updatedUsers, currentUser: updatedCurrent };
        });
      },

      redeemReferralCode: (code: string) => {
        const cleanCode = code.trim().toUpperCase();
        const { currentUser, grantProStatus } = get();

        if (!currentUser) {
          return { success: false, message: 'გთხოვთ გაიაროთ Google ავტორიზაცია საჩუქრის მისაღებად!' };
        }

        // Grant 7 Days (1 Week) of PRO Access!
        grantProStatus(currentUser.id, 7, `GIFT-7DAYS-${cleanCode}`);
        return {
          success: true,
          message: '🎉 გილოცავთ! თქვენ გაგიაქტიურდათ 1-კვირიანი (7 დღიანი) ულიმიტო PRO წვდომა!'
        };
      },

      revokeProStatus: (userId: string) => {
        set((state) => {
          const updatedUsers = state.allUsers.map((u) => {
            if (u.id === userId) {
              return { ...u, isPro: false, proExpiresAt: undefined, purchaseDate: undefined, flittTxId: undefined };
            }
            return u;
          });
          const updatedCurrent = state.currentUser?.id === userId
            ? { ...state.currentUser, isPro: false, proExpiresAt: undefined, purchaseDate: undefined, flittTxId: undefined }
            : state.currentUser;

          if (state.currentUser?.id === userId) {
            useSettingsStore.getState().setProUser(false);
          }
          return { allUsers: updatedUsers, currentUser: updatedCurrent };
        });
      },

      checkProStatusValidity: () => {
        const { currentUser } = get();
        if (!currentUser || !currentUser.isPro) {
          useSettingsStore.getState().setProUser(false);
          return false;
        }
        if (currentUser.proExpiresAt && currentUser.proExpiresAt <= Date.now()) {
          // Expired 7-day trial
          get().revokeProStatus(currentUser.id);
          return false;
        }
        useSettingsStore.getState().setProUser(true);
        return true;
      }
    }),
    {
      name: 'party_pass_auth_db'
    }
  )
);
