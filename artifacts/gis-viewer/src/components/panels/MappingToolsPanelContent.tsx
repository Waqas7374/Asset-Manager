import { Ruler, Pentagon, Pin, Minus, Share2, RotateCcw, Eye, TrendingUp } from "lucide-react";
import { useState } from "react";

const MAPPING_TOOLS = [
  { id: "distance", label: "Distance", icon: Ruler },
  { id: "area", label: "Area", icon: Pentagon },
  { id: "point", label: "Point", icon: Pin },
  { id: "line", label: "Line", icon: Minus },
  { id: "polygon", label: "Polygon", icon: Share2 },
  { id: "reset", label: "Reset", icon: RotateCcw },
];

const ANALYSIS_TOOLS = [
  { id: "line-of-sight", label: "Line of Sight Analysis", icon: Eye },
  { id: "elevation", label: "Elevation Profile", icon: TrendingUp },
];

export function MappingToolsPanelContent() {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const handleTool = (id: string) => {
    if (id === "reset") {
      setActiveTool(null);
      return;
    }
    setActiveTool(prev => (prev === id ? null : id));
  };

  return (
    <div className="p-4 space-y-4">
      {/* Mapping Tools */}
      <div className="bg-secondary/40 rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-md bg-primary/15 flex items-center justify-center">
            <Pin size={13} className="text-primary" />
          </div>
          <h3 className="text-sm font-bold text-foreground">Mapping Tools</h3>
        </div>

        <div className="bg-card rounded-xl p-2">
          <div className="grid grid-cols-3 gap-2">
            {MAPPING_TOOLS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => handleTool(id)}
                className={`
                  flex flex-col items-center justify-center gap-2 py-4 rounded-xl text-center
                  border transition-all duration-150
                  ${activeTool === id
                    ? "bg-primary/10 border-primary/30 text-primary"
                    : "bg-secondary/60 border-transparent text-foreground hover:bg-secondary hover:border-border"
                  }
                  ${id === "reset" ? "text-destructive hover:bg-destructive/10 hover:border-destructive/20" : ""}
                `}
              >
                <Icon size={22} strokeWidth={1.5} />
                <span className="text-[11px] font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Analysis */}
      <div className="bg-secondary/40 rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-md bg-primary/15 flex items-center justify-center">
            <TrendingUp size={13} className="text-primary" />
          </div>
          <h3 className="text-sm font-bold text-foreground">Analysis</h3>
        </div>

        <div className="bg-card rounded-xl p-2">
          <div className="grid grid-cols-2 gap-2">
            {ANALYSIS_TOOLS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => handleTool(id)}
                className={`
                  flex flex-col items-center justify-center gap-2 py-5 rounded-xl text-center
                  border transition-all duration-150
                  ${activeTool === id
                    ? "bg-primary/10 border-primary/30 text-primary"
                    : "bg-secondary/60 border-transparent text-foreground hover:bg-secondary hover:border-border"
                  }
                `}
              >
                <Icon size={22} strokeWidth={1.5} />
                <span className="text-[11px] font-medium leading-tight">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active tool hint */}
      {activeTool && activeTool !== "reset" && (
        <div className="bg-primary/8 border border-primary/20 rounded-xl px-3 py-2.5">
          <p className="text-xs text-primary font-medium">
            {activeTool === "distance" && "Click two points on the map to measure distance."}
            {activeTool === "area" && "Click to draw a polygon and measure area."}
            {activeTool === "point" && "Click on the map to drop a point marker."}
            {activeTool === "line" && "Click to draw a line on the map."}
            {activeTool === "polygon" && "Click to draw a polygon shape."}
            {activeTool === "line-of-sight" && "Click a source point then a target to analyze."}
            {activeTool === "elevation" && "Draw a line to view the elevation profile."}
          </p>
        </div>
      )}
    </div>
  );
}
