import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// ─── Hardcoded credentials ───────────────────────────────────────────────────
// TODO: replace with API call when backend is ready
export const VALID_CREDENTIALS = [
  { username: "admin", password: "admin123", displayName: "Admin", role: "admin" },
  { username: "operator", password: "op123", displayName: "Operator", role: "operator" },
] as const;

export type UserRole = "admin" | "operator";

export interface AuthUser {
  username: string;
  displayName: string;
  role: UserRole;
}

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  error: string | null;
  savedWorkspace: SavedWorkspace | null;
}

export interface SavedWorkspace {
  savedAt: string;
  activeLayer: string;
  activeSidebarItem: string | null;
  cameraPosition?: { lon: number; lat: number; altitude: number };
}

// Restore from sessionStorage on first load
function loadPersistedAuth(): AuthState {
  try {
    const raw = sessionStorage.getItem("gv_auth");
    if (raw) {
      const user = JSON.parse(raw) as AuthUser;
      return { user, isAuthenticated: true, error: null, savedWorkspace: loadSavedWorkspace() };
    }
  } catch {
    // ignore
  }
  return { user: null, isAuthenticated: false, error: null, savedWorkspace: loadSavedWorkspace() };
}

function loadSavedWorkspace(): SavedWorkspace | null {
  try {
    const raw = localStorage.getItem("gv_workspace");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const authSlice = createSlice({
  name: "auth",
  initialState: loadPersistedAuth,
  reducers: {
    login(state, action: PayloadAction<{ username: string; password: string }>) {
      const { username, password } = action.payload;
      const match = VALID_CREDENTIALS.find(
        c => c.username === username && c.password === password
      );
      if (match) {
        const user: AuthUser = {
          username: match.username,
          displayName: match.displayName,
          role: match.role,
        };
        state.user = user;
        state.isAuthenticated = true;
        state.error = null;
        sessionStorage.setItem("gv_auth", JSON.stringify(user));
      } else {
        state.error = "Invalid username or password.";
      }
    },
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      sessionStorage.removeItem("gv_auth");
    },
    clearError(state) {
      state.error = null;
    },
    saveWorkspace(state, action: PayloadAction<SavedWorkspace>) {
      state.savedWorkspace = action.payload;
      localStorage.setItem("gv_workspace", JSON.stringify(action.payload));
    },
    clearWorkspace(state) {
      state.savedWorkspace = null;
      localStorage.removeItem("gv_workspace");
    },
  },
});

export const { login, logout, clearError, saveWorkspace, clearWorkspace } = authSlice.actions;
export default authSlice.reducer;
