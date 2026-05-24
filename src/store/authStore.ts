import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { IUser } from "../types/user.types";

interface AuthState {
  isConnected: boolean;
  registeredUser: Omit<IUser, "password"> | null;
  accessToken: string | null;
  refreshToken: string | null;
  loginSuccess: (user: IUser | Omit<IUser, "password">, token: string) => void;
  logout: () => void;
  setAccessToken: (newAccessToken: string) => void;
  setRefreshToken: (newRefreshToken: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isConnected: false,
      registeredUser: null,
      accessToken: null,
      refreshToken: null,

      loginSuccess: (user, token) => {
        const { password, ...userNopassword } = user as IUser;

        set({
          isConnected: true,
          registeredUser: userNopassword,
          accessToken: token,
        });
      },
      logout: () => {
        set({
          isConnected: false,
          registeredUser: null,
          accessToken: null,
          refreshToken: null,
        });
      },
      setAccessToken: (newAccessToken) => set({ accessToken: newAccessToken }),
      setRefreshToken: (newRefreshToken) =>
        set({ refreshToken: newRefreshToken }),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        isConnected: state.isConnected,
        registeredUser: state.registeredUser,
        accessToken: state.accessToken,
      }),
    },
  ),
);
