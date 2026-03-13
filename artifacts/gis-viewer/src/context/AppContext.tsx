import React, { createContext, useContext, useState, useCallback } from "react";
import type { LayerType, SidebarItem } from "@/types";

interface AppContextType {
  activeLayer: LayerType;
  setActiveLayer: (layer: LayerType) => void;
  activeSidebarItem: SidebarItem | null;
  setActiveSidebarItem: (item: SidebarItem | null) => void;
  isPanelOpen: boolean;
  openPanel: (item: SidebarItem) => void;
  closePanel: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [activeLayer, setActiveLayer] = useState<LayerType>("osm");
  const [activeSidebarItem, setActiveSidebarItem] = useState<SidebarItem | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const openPanel = useCallback((item: SidebarItem) => {
    if (activeSidebarItem === item && isPanelOpen) {
      setIsPanelOpen(false);
      setActiveSidebarItem(null);
    } else {
      setActiveSidebarItem(item);
      setIsPanelOpen(true);
    }
  }, [activeSidebarItem, isPanelOpen]);

  const closePanel = useCallback(() => {
    setIsPanelOpen(false);
    setActiveSidebarItem(null);
  }, []);

  const toggleDarkMode = useCallback(() => {
    setIsDarkMode(prev => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return next;
    });
  }, []);

  return (
    <AppContext.Provider value={{
      activeLayer,
      setActiveLayer,
      activeSidebarItem,
      setActiveSidebarItem,
      isPanelOpen,
      openPanel,
      closePanel,
      isDarkMode,
      toggleDarkMode,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
