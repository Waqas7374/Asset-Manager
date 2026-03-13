import { useApp } from "@/context/AppContext";

interface ToggleProps {
  label: string;
  desc?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}

function Toggle({ label, desc, checked, onChange }: ToggleProps) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <div>
        <p className="text-xs font-medium text-foreground">{label}</p>
        {desc && <p className="text-[10px] text-muted-foreground">{desc}</p>}
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`
          relative w-9 h-5 rounded-full transition-colors flex-shrink-0
          ${checked ? "bg-primary" : "bg-secondary border border-border"}
        `}
      >
        <div className={`
          absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform
          ${checked ? "translate-x-4" : "translate-x-0.5"}
        `} />
      </button>
    </div>
  );
}

export function SettingsPanelContent() {
  const { isDarkMode, toggleDarkMode } = useApp();

  return (
    <div className="p-4 space-y-5">
      {/* Appearance */}
      <div>
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
          Appearance
        </h3>
        <div className="divide-y divide-border">
          <Toggle
            label="Dark Mode"
            desc="Use dark color scheme"
            checked={isDarkMode}
            onChange={toggleDarkMode}
          />
          <Toggle
            label="Smooth Animations"
            desc="Enable camera animations"
            checked={true}
            onChange={() => {}}
          />
        </div>
      </div>

      {/* Map Settings */}
      <div>
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
          Map
        </h3>
        <div className="divide-y divide-border">
          <Toggle
            label="Show Atmosphere"
            desc="Atmospheric scattering effect"
            checked={true}
            onChange={() => {}}
          />
          <Toggle
            label="Show Stars"
            desc="Starfield in space view"
            checked={true}
            onChange={() => {}}
          />
          <Toggle
            label="Fog Effect"
            desc="Ground-level fog rendering"
            checked={false}
            onChange={() => {}}
          />
          <Toggle
            label="Terrain Lighting"
            desc="Sun-based terrain shading"
            checked={true}
            onChange={() => {}}
          />
        </div>
      </div>

      {/* Performance */}
      <div>
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
          Performance
        </h3>
        <div>
          <label className="text-xs text-muted-foreground block mb-1.5">Render Quality</label>
          <select className="
            w-full px-2.5 py-1.5 text-xs rounded-lg
            bg-secondary border border-border
            text-foreground
            focus:outline-none focus:ring-1 focus:ring-ring
          ">
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>
      </div>

      {/* About */}
      <div className="border-t border-border pt-4">
        <div className="bg-secondary rounded-xl p-3 text-center space-y-1">
          <p className="text-xs font-semibold text-foreground">GeoVision 3D</p>
          <p className="text-[10px] text-muted-foreground">Powered by CesiumJS</p>
          <p className="text-[10px] text-muted-foreground">v1.0.0</p>
        </div>
      </div>
    </div>
  );
}
