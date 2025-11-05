import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { User } from "@/types/user";

// ------------------------------------------------------------
// Types
// ------------------------------------------------------------
interface AuthState {
    user: User | null;
    accessToken: string | null;
    isAuthenticated: boolean;

    // Actions
    setUser: (user: User) => void;
    setAccessToken: (token: string) => void;
    logout: () => void;
}

// ------------------------------------------------------------
// Store
// ------------------------------------------------------------
export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
        user: null,
        accessToken: null,
        isAuthenticated: false,

        setUser: (user) => set({ user, isAuthenticated: true }),
        setAccessToken: (token) => set({ accessToken: token }),
        logout: () => set({ user: null, accessToken: null, isAuthenticated: false }),
        }),
        {
        name: "auth-storage",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
            user: state.user,
            accessToken: state.accessToken,
            isAuthenticated: state.isAuthenticated,
        }),
        }
    )
);
