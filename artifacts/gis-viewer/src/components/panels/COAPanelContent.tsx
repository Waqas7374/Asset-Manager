import { ArrowLeft, Search, X, Plus } from "lucide-react";
import { useState } from "react";
import { useApiLoader } from "@/hooks/useApiLoader";
import { ApiLoader } from "@/components/ui/ApiLoader";

type Tab = "terrain" | "threat" | "pathfinding";

interface DataLayer {
  id: string;
  name: string;
  range: string;
  included: boolean;
}

const INITIAL_DATA_LAYERS: DataLayer[] = [
  { id: "1", name: "Geological_COG.tif", range: "0 - 255", included: true },
  { id: "2", name: "LULC_COG.tif", range: "0 - 255", included: true },
  { id: "3", name: "dem_COG.tif", range: "0 - 255", included: true },
  { id: "4", name: "hillshade_COG.tif", range: "0 - 255", included: true },
];

interface ThreatLayer {
  id: string;
  name: string;
  fileName: string;
}

/* ─── TAB 1: Terrain Classification & Mobility Analysis ─── */
function TerrainTab() {
  const [layers, setLayers] = useState<DataLayer[]>(INITIAL_DATA_LAYERS);
  const [search, setSearch] = useState("");
  const [selectAll, setSelectAll] = useState(true);
  const { state: clipState, run: runClip, reset: resetClip } = useApiLoader();

  const filtered = layers.filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase())
  );

  const toggleAll = () => {
    const next = !selectAll;
    setSelectAll(next);
    setLayers(prev => prev.map(l => ({ ...l, included: next })));
  };

  const toggleLayer = (id: string) => {
    setLayers(prev => {
      const next = prev.map(l => l.id === id ? { ...l, included: !l.included } : l);
      setSelectAll(next.every(l => l.included));
      return next;
    });
  };

  return (
    <div className="p-4 space-y-4">
      <div>
        <h2 className="text-lg font-bold text-foreground">Terrain Mobility Analysis</h2>
        <p className="text-xs text-muted-foreground mt-0.5">Click on tab to load layers</p>
      </div>

      <div className="bg-card border border-border rounded-2xl p-4 space-y-3">
        {/* Section header */}
        <div>
          <div className="flex items-center gap-1.5 mb-0.5">
            <svg className="w-3.5 h-3.5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7M12 3v18" />
            </svg>
            <span className="text-xs font-bold text-foreground">Data Layers</span>
          </div>
          <p className="text-[10px] text-muted-foreground">Select layers to include in terrain analysis</p>
        </div>

        {/* Search + Select All */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search layers..."
              className="w-full pl-7 pr-3 py-2 text-xs rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
          <label className="flex items-center gap-1.5 cursor-pointer flex-shrink-0">
            <input
              type="checkbox"
              checked={selectAll}
              onChange={toggleAll}
              className="w-4 h-4 rounded accent-primary cursor-pointer"
            />
            <span className="text-xs font-medium text-foreground">Select All</span>
          </label>
        </div>

        {/* Layer list */}
        <div className="space-y-2">
          {filtered.map(layer => (
            <div key={layer.id} className="flex items-center justify-between px-3 py-3 bg-secondary/50 rounded-xl border border-border">
              <div>
                <p className="text-xs font-semibold text-foreground">{layer.name}</p>
                <p className="text-[10px] text-muted-foreground">Range: {layer.range}</p>
              </div>
              <label className="flex items-center gap-1.5 cursor-pointer flex-shrink-0">
                <input
                  type="checkbox"
                  checked={layer.included}
                  onChange={() => toggleLayer(layer.id)}
                  className="w-4 h-4 rounded accent-primary cursor-pointer"
                />
                <span className="text-xs font-medium text-foreground">Include</span>
              </label>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="text-xs text-muted-foreground text-center py-4">No layers match your search</p>
          )}
        </div>

        {/* Clip button */}
        <button
          onClick={() => runClip({
            stages: [
              { label: "Validating selected layers...", durationMs: 800 },
              { label: "Clipping raster extents...", durationMs: 1400 },
              { label: "Reprojecting layers...", durationMs: 1000 },
              { label: "Finalizing output...", durationMs: 600 },
            ],
          })}
          disabled={clipState.loading}
          className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm"
        >
          {clipState.loading ? "Processing..." : "Clip Selected Layers"}
        </button>

        <ApiLoader state={clipState} onDismiss={resetClip} />
      </div>
    </div>
  );
}

/* ─── TAB 2: Threat Analysis ─── */
function ThreatTab() {
  const [filePath, setFilePath] = useState("");
  const [threatLayers, setThreatLayers] = useState<ThreatLayer[]>([]);
  const [dragOver, setDragOver] = useState(false);

  const addThreatLayer = () => {
    setThreatLayers(prev => [...prev, {
      id: Date.now().toString(),
      name: "auto from .shp",
      fileName: "",
    }]);
  };

  const removeThreatLayer = (id: string) => {
    setThreatLayers(prev => prev.filter(l => l.id !== id));
  };

  return (
    <div className="p-4 space-y-4">
      {/* GeoTIFF upload card */}
      <div className="bg-card border border-border rounded-2xl p-4 space-y-3">
        <div className="flex items-center gap-2 pb-2 border-b border-border">
          <svg className="w-4 h-4 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span className="text-sm font-bold text-foreground">Base Mobility Raster (GeoTIFF)</span>
        </div>

        <div>
          <p className="text-xs font-medium text-foreground mb-2">Upload GeoTIFF File</p>
          <div
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={() => setDragOver(false)}
            className={`
              border-2 border-dashed rounded-xl p-5 text-center transition-all
              ${dragOver ? "border-primary bg-primary/5" : "border-border bg-secondary/30"}
            `}
          >
            <label className="cursor-pointer">
              <div className="flex items-center justify-center gap-2 px-4 py-2.5 bg-muted rounded-lg mx-auto w-fit mb-2 hover:bg-muted/80 transition-colors">
                <span className="text-lg">📁</span>
                <span className="text-xs font-semibold text-foreground">Choose File or Drag & Drop</span>
              </div>
              <p className="text-[10px] text-muted-foreground">Supports .tif, .tiff files (Max 500MB)</p>
              <input type="file" accept=".tif,.tiff" className="hidden" />
            </label>
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-foreground mb-1.5">Or Enter File Path</p>
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={filePath}
              onChange={e => setFilePath(e.target.value)}
              placeholder="e.g., data/test.tif"
              className="flex-1 px-3 py-2 text-xs rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
            <div className="w-1.5 h-1.5 rounded-full bg-destructive flex-shrink-0" />
          </div>
        </div>
      </div>

      {/* Threat Layers card */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full border-2 border-destructive flex items-center justify-center">
              <div className="w-1 h-1 rounded-full bg-destructive" />
            </div>
            <span className="text-sm font-bold text-destructive">Threat Layers</span>
          </div>
          <button
            onClick={addThreatLayer}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-muted text-foreground rounded-lg text-xs font-semibold hover:bg-secondary transition-colors border border-border"
          >
            <Plus size={11} />
            Add Threat Layer
          </button>
        </div>

        {/* Table */}
        <div className="px-4 py-2">
          <div className="grid grid-cols-3 pb-2 border-b border-border">
            <span className="text-[10px] font-bold text-foreground uppercase tracking-wider">Select</span>
            <span className="text-[10px] font-bold text-foreground uppercase tracking-wider">Layer Name</span>
            <span className="text-[10px] font-bold text-foreground uppercase tracking-wider">Action</span>
          </div>
          {threatLayers.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-3">No threat layers selected.</p>
          ) : (
            <div className="divide-y divide-border">
              {threatLayers.map(l => (
                <div key={l.id} className="grid grid-cols-3 items-center py-2">
                  <input type="checkbox" className="w-3.5 h-3.5 accent-primary" />
                  <span className="text-xs text-foreground">{l.name || "—"}</span>
                  <button onClick={() => removeThreatLayer(l.id)} className="text-destructive hover:text-destructive/70">
                    <X size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Expanded add form */}
        {threatLayers.length > 0 && threatLayers.map(layer => (
          <div key={`form-${layer.id}`} className="mx-4 mb-4 border border-destructive/30 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-3 py-2 bg-destructive/5 border-b border-destructive/20">
              <span className="text-xs font-bold text-destructive">Threat Layer {threatLayers.indexOf(layer) + 1}</span>
              <button
                onClick={() => removeThreatLayer(layer.id)}
                className="w-5 h-5 rounded-full bg-destructive/20 text-destructive flex items-center justify-center hover:bg-destructive hover:text-white transition-colors"
              >
                <X size={10} />
              </button>
            </div>
            <div className="p-3 space-y-2">
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  <p className="text-[10px] text-muted-foreground mb-1.5">Upload Threat Files (.shp, .dbf, .shx, etc.)</p>
                  <label className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg border border-border cursor-pointer hover:bg-muted transition-colors">
                    <span className="text-xs font-medium text-foreground">Choose Files</span>
                    <input type="file" multiple className="hidden" />
                  </label>
                </div>
                <div className="flex-1">
                  <p className="text-[10px] text-muted-foreground mb-1.5">Name</p>
                  <input
                    type="text"
                    placeholder="auto from .shp"
                    className="w-full px-2.5 py-2 text-xs rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── TAB 3: Path Finding ─── */
function PathFindingTab() {
  const [movementType, setMovementType] = useState("Vehicle");
  const [threatBuffer, setThreatBuffer] = useState("100");
  const [gamma, setGamma] = useState("1.0");
  const [stealthMode, setStealthMode] = useState(false);
  const { state: pathState, run: runPath, reset: resetPath } = useApiLoader();

  return (
    <div className="p-4 space-y-4">
      <div>
        <h2 className="text-lg font-bold text-primary">Tactical Path Analysis</h2>
        <p className="text-xs text-muted-foreground mt-0.5">Mission-grade route computation for infantry & vehicles</p>
      </div>

      {/* Base Terrain Raster */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-3">
        <h3 className="text-sm font-bold text-primary mb-3">Base Terrain Raster</h3>
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 px-3 py-2 bg-card rounded-lg border border-border cursor-pointer hover:bg-secondary transition-colors flex-shrink-0">
            <span className="text-xs font-medium text-foreground">Choose File</span>
            <input type="file" accept=".tif,.tiff" className="hidden" />
          </label>
          <span className="text-xs text-muted-foreground flex-1">No file chosen</span>
          <button className="px-3 py-2 bg-muted text-foreground rounded-lg text-xs font-medium hover:bg-secondary transition-colors border border-border flex-shrink-0">
            Upload Raster
          </button>
        </div>
      </div>

      {/* Enemy Influence Layers */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-3">
        <div className="flex items-center gap-1.5">
          <h3 className="text-sm font-bold text-primary">Enemy Influence Layers</h3>
          <div className="w-1.5 h-1.5 rounded-full bg-destructive flex-shrink-0" />
        </div>
        <p className="text-xs text-muted-foreground mt-1">No influence layers loaded</p>
      </div>

      {/* Mission Parameters */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-3 space-y-3">
        <h3 className="text-sm font-bold text-primary">Mission Parameters</h3>

        <div className="flex items-center gap-3">
          <label className="text-xs font-medium text-foreground w-28 flex-shrink-0">Movement Type</label>
          <select
            value={movementType}
            onChange={e => setMovementType(e.target.value)}
            className="flex-1 px-2.5 py-2 text-xs rounded-lg bg-card border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-ring appearance-none"
          >
            {["Vehicle", "Infantry", "Helicopter", "Heavy Armor"].map(o => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-xs font-medium text-foreground w-28 flex-shrink-0">Threat Buffer (m)</label>
          <input
            type="number"
            value={threatBuffer}
            onChange={e => setThreatBuffer(e.target.value)}
            className="flex-1 px-2.5 py-2 text-xs rounded-lg bg-card border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>

        <div className="flex items-center gap-3">
          <label className="text-xs font-medium text-foreground w-28 flex-shrink-0">Gamma (optional)</label>
          <input
            type="number"
            value={gamma}
            onChange={e => setGamma(e.target.value)}
            step="0.1"
            className="flex-1 px-2.5 py-2 text-xs rounded-lg bg-card border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={stealthMode}
            onChange={e => setStealthMode(e.target.checked)}
            className="w-3.5 h-3.5 rounded accent-primary cursor-pointer"
          />
          <span className="text-xs font-medium text-foreground">Stealth Mode</span>
        </label>
      </div>

      {/* Actions */}
      <div className="space-y-2">
        <button
          onClick={() => runPath({
            stages: [
              { label: "Loading terrain raster...", durationMs: 700 },
              { label: "Applying threat buffers...", durationMs: 900 },
              { label: "Running pathfinding algorithm...", durationMs: 1800 },
              { label: "Rendering route on map...", durationMs: 600 },
            ],
          })}
          disabled={pathState.loading}
          className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm"
        >
          {pathState.loading ? "Computing..." : "Compute Tactical Path"}
        </button>

        <ApiLoader state={pathState} onDismiss={resetPath} />

        <button className="w-full py-2 text-sm font-bold text-foreground hover:text-primary transition-colors">
          Clear Points
        </button>
      </div>
    </div>
  );
}

/* ─── MAIN COA PANEL ─── */
interface COAPanelContentProps {
  aoiName: string;
  onBack: () => void;
}

const TABS: { id: Tab; label: string }[] = [
  { id: "terrain", label: "Terrain Classification & Mobility Analysis" },
  { id: "threat", label: "Threat Analysis" },
  { id: "pathfinding", label: "Path Finding" },
];

export function COAPanelContent({ aoiName, onBack }: COAPanelContentProps) {
  const [activeTab, setActiveTab] = useState<Tab>("terrain");

  return (
    <div className="flex flex-col h-full">
      {/* Back + Tabs header */}
      <div className="flex-shrink-0 px-4 pt-3 pb-0 space-y-3">
        {/* Back button + AOI name */}
        <div className="flex items-center gap-2">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-xl bg-secondary border border-border flex items-center justify-center hover:bg-muted transition-colors flex-shrink-0"
          >
            <ArrowLeft size={14} className="text-foreground" />
          </button>
          <div>
            <p className="text-[10px] text-muted-foreground leading-tight">Area of Interest</p>
            <p className="text-xs font-semibold text-foreground leading-tight">{aoiName}</p>
          </div>
        </div>

        {/* Tab bar */}
        <div className="flex border-b border-border gap-1">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex-1 pb-2.5 pt-1 text-[10px] font-semibold leading-tight text-center transition-all border-b-2 -mb-px
                ${activeTab === tab.id
                  ? "text-primary border-primary"
                  : "text-muted-foreground border-transparent hover:text-foreground"
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === "terrain" && <TerrainTab />}
        {activeTab === "threat" && <ThreatTab />}
        {activeTab === "pathfinding" && <PathFindingTab />}
      </div>
    </div>
  );
}
