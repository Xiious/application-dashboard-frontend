import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { IUser } from "../types/user.types";

interface AuthState {
  isAuthenticated: boolean;
  registeredUser: IUser | null;
  setRegisteredUser: (user: IUser) => void;
  login: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      registeredUser: null,

      setRegisteredUser: (user) => set({ registeredUser: user }),

      login: () =>
        set({
          isAuthenticated: true,
        }),

      logout: () =>
        set({
          isAuthenticated: false,
        }),
    }),
    {
      name: "auth-storage",
    },
  ),
);
