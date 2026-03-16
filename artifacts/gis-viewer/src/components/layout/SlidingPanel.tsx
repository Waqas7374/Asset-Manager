import { X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { LayersPanelContent } from "@/components/panels/LayersPanelContent";
import { SearchPanelContent } from "@/components/panels/SearchPanelContent";
import { AnalyticsPanelContent } from "@/components/panels/AnalyticsPanelContent";
import { SettingsPanelContent } from "@/components/panels/SettingsPanelContent";
import { MappingToolsPanelContent } from "@/components/panels/MappingToolsPanelContent";
import { AOIPanelContent } from "@/components/panels/AOIPanelContent";
import { ActiveLayersPanelContent } from "@/components/panels/ActiveLayersPanelContent";
import { SimulationPanelContent } from "@/components/panels/SimulationPanelContent";
import { InfoSheetPanelContent } from "@/components/panels/InfoSheetPanelContent";
import type { SidebarItem } from "@/types";

const PANEL_TITLES: Record<SidebarItem, string> = {
  layers: "Layer Controls",
  search: "Search & Navigate",
  analytics: "Analytics",
  settings: "Settings",
  mapping: "Mapping Tools",
  aoi: "Area of Interest",
  "active-layers": "Active Layers",
  simulation: "Simulation Effects",
  "info-sheet": "Info Sheet",
};

export function SlidingPanel() {
  const { isPanelOpen, activeSidebarItem, closePanel } = useApp();

  const renderContent = () => {
    switch (activeSidebarItem) {
      case "layers": return <LayersPanelContent />;
      case "search": return <SearchPanelContent />;
      case "analytics": return <AnalyticsPanelContent />;
      case "settings": return <SettingsPanelContent />;
      case "mapping": return <MappingToolsPanelContent />;
      case "aoi": return <AOIPanelContent />;
      case "active-layers": return <ActiveLayersPanelContent />;
      case "simulation": return <SimulationPanelContent />;
      case "info-sheet": return <InfoSheetPanelContent />;
      default: return null;
    }
  };

  return (
    <div
      className={`
        relative flex-shrink-0 bg-card border-r border-border z-30 overflow-hidden
        transition-all duration-300 ease-in-out
        ${isPanelOpen ? "w-72" : "w-0"}
      `}
    >
      <div className="w-72 h-full flex flex-col">
        {/* Panel Header */}
        <div className="flex items-center justify-between px-4 py-3.5 border-b border-border flex-shrink-0">
          <h2 className="text-sm font-semibold text-foreground">
            {activeSidebarItem ? PANEL_TITLES[activeSidebarItem] : ""}
          </h2>
          <button
            onClick={closePanel}
            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        {/* Panel Content */}
        <div className="flex-1 overflow-y-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
