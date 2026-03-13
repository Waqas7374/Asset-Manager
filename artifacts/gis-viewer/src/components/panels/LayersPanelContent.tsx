import { useApp } from "@/context/AppContext";
import type { LayerType } from "@/types";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

const BASE_LAYERS: { id: LayerType; name: string; desc: string }[] = [
  { id: "osm", name: "OpenStreetMap", desc: "Standard map tiles" },
  { id: "satellite", name: "Satellite", desc: "Aerial imagery" },
  { id: "terrain", name: "Terrain", desc: "Topographic map" },
];

const OVERLAY_LAYERS = [
  { id: "roads", name: "Roads", desc: "Road network overlay" },
  { id: "buildings", name: "Buildings", desc: "3D building footprints" },
  { id: "grid", name: "Grid", desc: "Geographic grid lines" },
];

export function LayersPanelContent() {
  const { activeLayer, setActiveLayer } = useApp();
  const [visibleOverlays, setVisibleOverlays] = useState<Record<string, boolean>>({
    roads: true,
    buildings: false,
    grid: false,
  });

  const toggleOverlay = (id: string) => {
    setVisibleOverlays(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="p-4 space-y-5">
      {/* Base Layers */}
      <div>
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Base Layer
        </h3>
        <div className="space-y-1.5">
          {BASE_LAYERS.map(layer => (
            <button
              key={layer.id}
              onClick={() => setActiveLayer(layer.id)}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all
                ${activeLayer === layer.id
                  ? "bg-primary/10 border border-primary/30 text-foreground"
                  : "hover:bg-secondary text-foreground border border-transparent"
                }
              `}
            >
              <div className={`
                w-4 h-4 rounded-full border-2 flex-shrink-0 transition-all
                ${activeLayer === layer.id
                  ? "border-primary bg-primary"
                  : "border-muted-foreground/40"
                }
              `}>
                {activeLayer === layer.id && (
                  <div className="w-full h-full rounded-full scale-50 bg-primary-foreground" />
                )}
              </div>
              <div>
                <p className="text-xs font-medium leading-tight">{layer.name}</p>
                <p className="text-[10px] text-muted-foreground leading-tight">{layer.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-border" />

      {/* Overlay Layers */}
      <div>
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Overlays
        </h3>
        <div className="space-y-1.5">
          {OVERLAY_LAYERS.map(layer => (
            <div
              key={layer.id}
              className="flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-secondary transition-colors"
            >
              <div>
                <p className="text-xs font-medium text-foreground leading-tight">{layer.name}</p>
                <p className="text-[10px] text-muted-foreground leading-tight">{layer.desc}</p>
              </div>
              <button
                onClick={() => toggleOverlay(layer.id)}
                className={`
                  flex items-center justify-center w-7 h-7 rounded-lg transition-colors
                  ${visibleOverlays[layer.id]
                    ? "text-primary hover:bg-primary/10"
                    : "text-muted-foreground hover:bg-secondary"
                  }
                `}
              >
                {visibleOverlays[layer.id] ? <Eye size={14} /> : <EyeOff size={14} />}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Opacity slider */}
      <div className="border-t border-border pt-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Opacity</span>
          <span className="text-xs font-medium text-foreground">100%</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          defaultValue={100}
          className="w-full h-1.5 rounded-full appearance-none bg-secondary accent-primary cursor-pointer"
        />
      </div>
    </div>
  );
}
