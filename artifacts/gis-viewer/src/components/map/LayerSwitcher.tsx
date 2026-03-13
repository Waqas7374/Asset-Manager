import { useState } from "react";
import { Layers } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { LayerType } from "@/types";

const LAYERS: { id: LayerType; name: string; icon: string; description: string }[] = [
  { id: "osm", name: "Map", icon: "🗺️", description: "OpenStreetMap" },
  { id: "satellite", name: "Satellite", icon: "🛰️", description: "Aerial imagery" },
  { id: "terrain", name: "Terrain", icon: "⛰️", description: "Topographic" },
];

export function LayerSwitcher() {
  const [open, setOpen] = useState(false);
  const { activeLayer, setActiveLayer } = useApp();

  const current = LAYERS.find(l => l.id === activeLayer) ?? LAYERS[0];

  return (
    <div className="absolute top-3 right-3 z-20">
      {/* Main toggle button */}
      <div className="relative">
        <button
          onClick={() => setOpen(v => !v)}
          className={`
            flex items-center gap-2 px-3 py-2 rounded-xl
            bg-card/95 backdrop-blur-sm border border-border
            shadow-lg hover:shadow-xl transition-all duration-150 text-foreground
            ${open ? "border-primary/50 shadow-primary/10" : ""}
          `}
          title="Switch layers"
        >
          <Layers size={15} className={open ? "text-primary" : "text-muted-foreground"} />
          <span className="text-xs font-medium">{current.name}</span>
          <svg
            className={`w-3 h-3 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Dropdown panel */}
        {open && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
            <div className="absolute right-0 top-full mt-2 z-20 bg-card/95 backdrop-blur-sm border border-border rounded-xl shadow-xl overflow-hidden min-w-40">
              <div className="p-1.5 space-y-0.5">
                {LAYERS.map(layer => (
                  <button
                    key={layer.id}
                    onClick={() => {
                      setActiveLayer(layer.id);
                      setOpen(false);
                    }}
                    className={`
                      w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all
                      ${activeLayer === layer.id
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-secondary text-foreground"
                      }
                    `}
                  >
                    <span className="text-base leading-none">{layer.icon}</span>
                    <div>
                      <p className="text-xs font-semibold leading-tight">{layer.name}</p>
                      <p className={`text-[10px] leading-tight ${activeLayer === layer.id ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                        {layer.description}
                      </p>
                    </div>
                    {activeLayer === layer.id && (
                      <svg className="w-3.5 h-3.5 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>

              {/* Footer */}
              <div className="border-t border-border px-3 py-2">
                <p className="text-[10px] text-muted-foreground">Open source tiles</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
