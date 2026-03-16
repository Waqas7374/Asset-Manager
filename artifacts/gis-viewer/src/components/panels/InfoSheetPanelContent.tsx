import { Globe, Trash2, Plus } from "lucide-react";
import { useState } from "react";

interface Site {
  id: string;
  name: string;
  checked: boolean;
}

const INITIAL_SITES: Site[] = [
  { id: "1", name: "info_sites", checked: false },
  { id: "2", name: "test", checked: false },
  { id: "3", name: "Lahore", checked: false },
];

export function InfoSheetPanelContent() {
  const [sites, setSites] = useState<Site[]>(INITIAL_SITES);
  const [isDrawing, setIsDrawing] = useState(false);

  const toggleSite = (id: string) => {
    setSites(prev => prev.map(s => s.id === id ? { ...s, checked: !s.checked } : s));
  };

  const deleteSite = (id: string) => {
    setSites(prev => prev.filter(s => s.id !== id));
  };

  return (
    <div className="p-4 space-y-4">
      {/* Info Sheet header */}
      <div className="bg-secondary/40 rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <Globe size={15} className="text-primary" />
          <h3 className="text-sm font-bold text-foreground">Info Sheet</h3>
        </div>

        <div className="bg-card rounded-xl border border-border overflow-hidden">
          {/* Sites header */}
          <div className="px-3 py-3 bg-secondary/60 border-b border-border">
            <span className="text-xs font-bold text-foreground">Sites</span>
          </div>

          {/* Draw new site button */}
          <div className="px-3 py-2.5 border-b border-border">
            <button
              onClick={() => setIsDrawing(v => !v)}
              className={`
                flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all border
                ${isDrawing
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-secondary text-foreground border-border hover:bg-muted"
                }
              `}
            >
              <Plus size={12} strokeWidth={2.5} />
              Draw New Site
            </button>
          </div>

          {/* Sites list */}
          <div className="divide-y divide-border">
            {sites.map(site => (
              <div key={site.id} className="flex items-center justify-between px-3 py-2.5 hover:bg-secondary/40 transition-colors">
                <label className="flex items-center gap-2.5 cursor-pointer flex-1">
                  <input
                    type="checkbox"
                    checked={site.checked}
                    onChange={() => toggleSite(site.id)}
                    className="w-3.5 h-3.5 rounded accent-primary cursor-pointer"
                  />
                  <span className="text-xs text-foreground font-medium">{site.name}</span>
                </label>
                <button
                  onClick={() => deleteSite(site.id)}
                  className="w-6 h-6 flex items-center justify-center text-destructive hover:bg-destructive/15 rounded-md transition-colors"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
            {sites.length === 0 && (
              <p className="text-xs text-muted-foreground text-center py-5">No sites defined</p>
            )}
          </div>
        </div>
      </div>

      {/* Tip */}
      {isDrawing && (
        <div className="bg-primary/8 border border-primary/20 rounded-xl px-3 py-2.5">
          <p className="text-xs text-primary font-medium">
            Click on the map to define the boundary of your new site.
          </p>
        </div>
      )}
    </div>
  );
}
