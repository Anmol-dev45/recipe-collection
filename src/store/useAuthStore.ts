import { create } from "zustand";
import type { AuthUser, UserRecord } from "../types/User";
import { persist } from "zustand/middleware";

interface AuthState {
    user: AuthUser | null;
    registeredUsers: UserRecord[];
    loading: boolean
    error: string | null;


    login: (email: string, password: string) => Promise<AuthUser>
    register : (name: string, email: string, password: string) => Promise<AuthUser>
    logout: () => void;
    clearError: () => void;
}


async function fetchSeedUsers(): Promise<UserRecord[]> {
    const response  = await fetch(`${import.meta.env.BASE_URL}data/users.json`)
    if (!response.ok) {
        throw new Error(`Failed to load /data/users.json (HTTP ${response.status}).`)
    }
    const data = (await response.json()) as unknown
    if(!Array.isArray(data)) {
        throw new Error("Invalid users.json format: expected an array.");
    }
    return data as UserRecord[]
}


export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      registeredUsers: [],
      loading: false,
      error: null,

      login: async (email, password) => {
        set({ loading: true, error: null });
        try {
          const seedUsers = await fetchSeedUsers();
          const allUsers = [...seedUsers, ...get().registeredUsers];
          const normalizedEmail = email.trim().toLowerCase();

          const match = allUsers.find(
            (u) =>
              u.email.trim().toLowerCase() === normalizedEmail &&
              u.password === password,
          );


          if (!match) {
            throw new Error("Invalid email or password.");
          }

          const { password: _ignored, ...safeUser } = match;
          set({ user: safeUser, loading: false, error: null });
          return safeUser;
        } catch (err) {
          const message =
            err instanceof Error ? err.message : "Unable to sign in.";
          set({ loading: false, error: message });
          throw err;
        }
      },

      register: async (name, email, password) => {
        set({ loading: true, error: null });
        try {
          const cleanName = name.trim();
          const cleanEmail = email.trim();
          if (!cleanName || !cleanEmail || password.length < 4) {
            throw new Error("Provide a valid name, email, and password (min 4 chars).");
          }

          const seedUsers = await fetchSeedUsers();
          const allUsers = [...seedUsers, ...get().registeredUsers];
          const normalizedEmail = cleanEmail.toLowerCase();

          const alreadyExists = allUsers.some(
            (u) => u.email.trim().toLowerCase() === normalizedEmail,
          );
          if (alreadyExists) {
            throw new Error("An account with this email already exists.");
          }

          const nextId = allUsers.reduce((max, u) => Math.max(max, u.id), 0) + 1;
          const newRecord: UserRecord = {
            id: nextId,
            name: cleanName,
            email: cleanEmail,
            password,
          };

          const { password: _ignored, ...safeUser } = newRecord;
          set({
            registeredUsers: [...get().registeredUsers, newRecord],
            user: safeUser,
            loading: false,
            error: null,
          });
          return safeUser;
        } catch (err) {
          const message =
            err instanceof Error ? err.message : "Unable to register.";
          set({ loading: false, error: message });
          throw err;
        }
      },

      logout: () => set({ user: null, error: null }),
      clearError: () => set({ error: null }),
    }),
    {
      name: "coursework.auth.store",
      partialize: (state) => ({
        user: state.user,
        registeredUsers: state.registeredUsers,
      }),
    },
  ),
);