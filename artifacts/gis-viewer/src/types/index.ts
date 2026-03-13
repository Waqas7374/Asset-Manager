export type LayerType = "osm" | "satellite" | "terrain";

export interface MapLayer {
  id: LayerType;
  name: string;
  description: string;
  thumbnail?: string;
}

export type SidebarItem = "layers" | "search" | "analytics" | "settings";

export interface AppState {
  activeLayer: LayerType;
  activeSidebarItem: SidebarItem | null;
  isPanelOpen: boolean;
  isDarkMode: boolean;
}
