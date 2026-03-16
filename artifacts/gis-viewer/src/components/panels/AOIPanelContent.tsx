import { Eye, Pencil, Download, Trash2, MapPin } from "lucide-react";
import { useState } from "react";

interface AOI {
  id: string;
  name: string;
  buffer: number;
  visible: boolean;
}

const INITIAL_AOIS: AOI[] = [
  { id: "1", name: "wss", buffer: 0, visible: true },
  { id: "2", name: "sohawa", buffer: 88, visible: true },
  { id: "3", name: "Islamabad", buffer: 0, visible: false },
  { id: "4", name: "Model test", buffer: 0, visible: false },
  { id: "5", name: "BIGGYYYYY", buffer: 0, visible: true },
  { id: "6", name: "test", buffer: 0, visible: false },
  { id: "7", name: "testing", buffer: 0, visible: false },
];

export function AOIPanelContent() {
  const [aois, setAois] = useState<AOI[]>(INITIAL_AOIS);
  const [isDrawing, setIsDrawing] = useState(false);

  const toggleVisibility = (id: string) => {
    setAois(prev => prev.map(a => a.id === id ? { ...a, visible: !a.visible } : a));
  };

  const deleteAoi = (id: string) => {
    setAois(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div className="p-4 space-y-4">
      {/* Action buttons */}
      <div className="flex gap-2">
        <button
          onClick={() => setIsDrawing(v => !v)}
          className={`
            flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all
            ${isDrawing
              ? "bg-primary/90 text-primary-foreground shadow-sm"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
            }
          `}
          style={{ background: isDrawing ? undefined : "#1a3a5c" }}
        >
          {isDrawing ? "Drawing..." : "Draw AOI"}
        </button>
        <button
          onClick={() => setIsDrawing(false)}
          className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-secondary text-secondary-foreground hover:bg-muted border border-border transition-colors"
        >
          Clear
        </button>
      </div>

      {/* Public AOIs */}
      <div className="bg-card rounded-2xl border border-border p-3">
        <div className="flex items-center gap-2">
          <MapPin size={14} className="text-muted-foreground" />
          <h3 className="text-sm font-bold text-foreground">Public AOIs</h3>
        </div>
        <p className="text-xs text-muted-foreground mt-2 pl-1">No public AOIs available</p>
      </div>

      {/* My AOIs */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="flex items-center gap-2 p-3 border-b border-border">
          <MapPin size={14} className="text-muted-foreground" />
          <h3 className="text-sm font-bold text-foreground">My AOIs</h3>
          <span className="ml-auto text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">{aois.length}</span>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-border">
          {aois.map(aoi => (
            <div key={aoi.id} className="flex items-center justify-between px-3 py-2.5 hover:bg-secondary/40 transition-colors">
              <div>
                <p className="text-xs font-semibold text-foreground">{aoi.name}</p>
                <p className="text-[10px] text-muted-foreground">Buffer: {aoi.buffer} m</p>
              </div>
              <div className="flex items-center gap-1">
                {/* View */}
                <button
                  onClick={() => toggleVisibility(aoi.id)}
                  className={`
                    w-7 h-7 rounded-lg flex items-center justify-center transition-colors
                    ${aoi.visible ? "bg-primary text-white" : "bg-secondary text-muted-foreground hover:bg-primary/20 hover:text-primary"}
                  `}
                >
                  <Eye size={12} />
                </button>
                {/* Edit */}
                <button className="w-7 h-7 rounded-lg flex items-center justify-center bg-secondary text-muted-foreground hover:bg-muted transition-colors">
                  <Pencil size={12} />
                </button>
                {/* Download */}
                <button className="w-7 h-7 rounded-lg flex items-center justify-center bg-secondary text-muted-foreground hover:bg-muted transition-colors">
                  <Download size={12} />
                </button>
                {/* Delete */}
                <button
                  onClick={() => deleteAoi(aoi.id)}
                  className="w-7 h-7 rounded-lg flex items-center justify-center bg-destructive/15 text-destructive hover:bg-destructive hover:text-white transition-colors"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          ))}
          {aois.length === 0 && (
            <p className="text-xs text-muted-foreground text-center py-6">No AOIs defined yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
