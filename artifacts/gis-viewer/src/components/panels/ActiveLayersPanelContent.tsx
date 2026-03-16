import { Globe, ChevronDown, User, Car, Plane, Bookmark, MapPin, RotateCcw, Download } from "lucide-react";
import { useState } from "react";

interface AccordionLayerProps {
  title: string;
  children?: React.ReactNode;
  defaultOpen?: boolean;
}

function AccordionLayer({ title, children, defaultOpen = false }: AccordionLayerProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between px-3 py-3 bg-secondary/60 hover:bg-secondary transition-colors"
      >
        <span className="text-xs font-semibold text-foreground">{title}</span>
        <ChevronDown size={14} className={`text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && children && (
        <div className="px-3 py-2 bg-card border-t border-border">
          {children}
        </div>
      )}
    </div>
  );
}

const STREET_VIEW_OPTIONS = [
  { id: "360", label: "360° View - Person Sight", icon: User },
  { id: "vehicle", label: "Vehicle Tour", icon: Car },
  { id: "aircraft", label: "Aircraft Tour", icon: Plane },
];

const QUICK_ACTIONS = [
  { id: "bookmark", label: "Bookmark", icon: Bookmark },
  { id: "coordinates", label: "Coordinates", icon: MapPin },
  { id: "reset-north", label: "Reset North", icon: RotateCcw },
  { id: "export", label: "Export", icon: Download },
];

export function ActiveLayersPanelContent() {
  const [activeStreetView, setActiveStreetView] = useState<string | null>(null);

  return (
    <div className="p-4 space-y-5">
      {/* Active Layers */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Globe size={15} className="text-primary" />
          <h3 className="text-sm font-bold text-foreground">Active Layers</h3>
        </div>
        <div className="space-y-2">
          <AccordionLayer title="3D Tilesets" defaultOpen>
            <p className="text-xs text-muted-foreground py-1">No tilesets loaded</p>
          </AccordionLayer>
          <AccordionLayer title="3D Tilesets">
            <p className="text-xs text-muted-foreground py-1">No tilesets loaded</p>
          </AccordionLayer>
          <AccordionLayer title="Assets">
            <label className="flex items-center gap-2 py-1 cursor-pointer">
              <input
                type="checkbox"
                className="w-3.5 h-3.5 rounded accent-primary cursor-pointer"
              />
              <span className="text-xs text-foreground">Assets</span>
            </label>
          </AccordionLayer>
        </div>
      </div>

      <div className="border-t border-border" />

      {/* Street View */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-4 h-4 rounded-full border-2 border-primary flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
          </div>
          <h3 className="text-sm font-bold text-foreground">Street View</h3>
        </div>
        <div className="space-y-1.5">
          {STREET_VIEW_OPTIONS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveStreetView(prev => prev === id ? null : id)}
              className={`
                w-full flex items-center gap-3 px-3 py-3 rounded-xl border text-left transition-all
                ${activeStreetView === id
                  ? "bg-primary/10 border-primary/30 text-primary"
                  : "bg-card border-border text-foreground hover:bg-secondary hover:border-border"
                }
              `}
            >
              <Icon size={16} strokeWidth={1.5} className={activeStreetView === id ? "text-primary" : "text-muted-foreground"} />
              <span className="text-xs font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-border" />

      {/* Quick Actions */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-4 h-4 rounded-full border-2 border-primary" />
          <h3 className="text-sm font-bold text-foreground">Quick Actions</h3>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {QUICK_ACTIONS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className="flex items-center gap-2 px-3 py-3 rounded-xl bg-card border border-border text-foreground hover:bg-secondary hover:border-border transition-colors text-left"
            >
              <Icon size={13} className="text-muted-foreground flex-shrink-0" />
              <span className="text-xs font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
