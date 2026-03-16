import { Plus, RotateCcw, Play, Crosshair } from "lucide-react";
import { useState } from "react";
import { useApiLoader } from "@/hooks/useApiLoader";
import { ApiLoader } from "@/components/ui/ApiLoader";

const SIMULATORS = [
  "Being 747",
  "F-16 Fighting Falcon",
  "MQ-9 Reaper",
  "AH-64 Apache",
  "CH-47 Chinook",
  "Patriot Missile",
];

const PROJECTILE_OPTIONS = ["Ballistic", "Guided", "Cruise", "Hypersonic"];

export function SimulationPanelContent() {
  const [takeoffSet, setTakeoffSet] = useState(false);
  const [targetSet, setTargetSet] = useState(false);
  const [simulator, setSimulator] = useState("Being 747");
  const [velocity, setVelocity] = useState("1");
  const [elevation, setElevation] = useState("45");
  const [spread, setSpread] = useState("");
  const [projectile, setProjectile] = useState("");
  const { state: simState, run: runSim, reset: resetSim } = useApiLoader();

  const clearAll = () => {
    setTakeoffSet(false);
    setTargetSet(false);
  };

  return (
    <div className="p-4 space-y-5 pb-6">
      {/* Simulation Effects header */}
      <div>
        <div className="flex items-center gap-2 pb-3 border-b-2 border-primary">
          <Crosshair size={15} className="text-primary" />
          <h3 className="text-xs font-bold text-foreground uppercase tracking-widest">Simulation Effects</h3>
        </div>
      </div>

      {/* Take off / Target buttons */}
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => setTakeoffSet(v => !v)}
          className={`
            flex flex-col items-center justify-center gap-2 py-4 rounded-xl border-2 transition-all text-center
            ${takeoffSet
              ? "border-primary bg-primary/10 text-primary"
              : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-secondary"
            }
          `}
        >
          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${takeoffSet ? "border-primary bg-primary" : "border-foreground"}`}>
            <div className={`w-2 h-2 rounded-full ${takeoffSet ? "bg-white" : "bg-foreground"}`} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider">1. Take Off Point</span>
        </button>
        <button
          onClick={() => setTargetSet(v => !v)}
          className={`
            flex flex-col items-center justify-center gap-2 py-4 rounded-xl border-2 transition-all text-center
            ${targetSet
              ? "border-primary bg-primary/10 text-primary"
              : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-secondary"
            }
          `}
        >
          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${targetSet ? "border-primary" : "border-foreground"}`}>
            <Plus size={12} strokeWidth={2.5} className={targetSet ? "text-primary" : "text-foreground"} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider">2. Add Target</span>
        </button>
      </div>

      {/* Clear All */}
      <button
        onClick={clearAll}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-destructive/30 text-destructive hover:bg-destructive/10 transition-colors"
      >
        <RotateCcw size={14} />
        <span className="text-xs font-bold uppercase tracking-wider">Clear All</span>
      </button>

      {/* Simulator Selection */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-base">✏️</span>
          <h3 className="text-xs font-bold text-foreground uppercase tracking-widest">Simulator Selection</h3>
        </div>
        <select
          value={simulator}
          onChange={e => setSimulator(e.target.value)}
          className="w-full px-3 py-2.5 text-sm rounded-xl bg-card border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary appearance-none cursor-pointer"
        >
          {SIMULATORS.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <p className="text-[10px] text-muted-foreground mt-1.5 px-1">Select a simulation to view technical specifications</p>
      </div>

      <div className="border-t border-border" />

      {/* Projectile VIZ */}
      <div>
        <h3 className="text-xs font-bold text-foreground uppercase tracking-widest mb-4">Projectile VIZ</h3>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Range in tank (m)</label>
            <input
              type="text"
              placeholder="Selected Range in One Tank"
              readOnly
              className="w-full px-3 py-2.5 text-xs rounded-xl bg-secondary border border-border text-muted-foreground placeholder:text-muted-foreground/60 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Velocity (Anim Speed)</label>
            <input
              type="number"
              value={velocity}
              onChange={e => setVelocity(e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-xl bg-card border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Elevation (deg)</label>
            <input
              type="number"
              value={elevation}
              onChange={e => setElevation(e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-xl bg-card border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Spread (deg)</label>
            <input
              type="number"
              value={spread}
              onChange={e => setSpread(e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-xl bg-card border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Animate Projectile</label>
            <select
              value={projectile}
              onChange={e => setProjectile(e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-xl bg-card border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary appearance-none cursor-pointer"
            >
              <option value="">Select type...</option>
              {PROJECTILE_OPTIONS.map(o => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Execute button */}
      <button
        onClick={() => runSim({
          stages: [
            { label: "Initializing simulator...", durationMs: 600 },
            { label: "Calculating trajectory...", durationMs: 1200 },
            { label: "Rendering projectile path...", durationMs: 1000 },
            { label: "Running physics engine...", durationMs: 800 },
            { label: "Applying visual effects...", durationMs: 500 },
          ],
        })}
        disabled={simState.loading}
        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#1a3a5c] hover:bg-[#1e4470] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm uppercase tracking-widest transition-colors shadow-md"
      >
        <Play size={14} fill="white" />
        {simState.loading ? "Running..." : "Execute Simulation"}
      </button>

      <ApiLoader state={simState} onDismiss={resetSim} />
    </div>
  );
}
