import { useEffect, useRef, useState } from "react";
import { useCesium } from "@/hooks/useCesium";
import { useApp } from "@/context/AppContext";
import { LayerSwitcher } from "./LayerSwitcher";
import { AlertTriangle, RefreshCw, Home, RotateCcw, Maximize } from "lucide-react";
import { useAppDispatch } from "@/store/hooks";
import { saveWorkspace } from "@/store/authSlice";

// ── Compact icon button for map controls ────────────────────────────────────
function MapButton({
  icon: Icon,
  label,
  onClick,
  variant = "default",
}: {
  icon: React.ElementType;
  label: string;
  onClick: () => void;
  variant?: "default" | "danger";
}) {
  return (
    <div className="relative group">
      <button
        onClick={onClick}
        className={`
          w-9 h-9 flex items-center justify-center rounded-xl border shadow-md
          backdrop-blur-sm transition-all duration-150
          ${variant === "danger"
            ? "bg-destructive/80 border-destructive/50 text-white hover:bg-destructive"
            : "bg-card/80 border-border/60 text-foreground hover:bg-card hover:border-border"
          }
        `}
        aria-label={label}
      >
        <Icon size={15} />
      </button>
      {/* Tooltip */}
      <div className="absolute right-full mr-2 top-1/2 -translate-y-1/2 pointer-events-none z-50">
        <div className="bg-popover border border-border text-foreground text-xs font-medium px-2 py-1 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          {label}
        </div>
      </div>
    </div>
  );
}

export function MapViewer() {
  const containerId = "cesiumContainer";
  const { viewerRef, initViewer, switchLayer, flyHome } = useCesium(containerId);
  const { activeLayer, activeSidebarItem, closePanel } = useApp();
  const dispatch = useAppDispatch();
  const initialized = useRef(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    initViewer().catch(err => {
      setError(err?.message ?? "Failed to initialize 3D map viewer");
    });
  }, [initViewer]);

  useEffect(() => {
    if (!viewerRef.current) return;
    switchLayer(activeLayer);
  }, [activeLayer, switchLayer, viewerRef]);

  const handleHome = () => {
    flyHome();
  };

  const handleReset = () => {
    closePanel();
    flyHome();
  };

  const handleFullscreen = () => {
    const el = document.getElementById(containerId);
    if (el) {
      if (!document.fullscreenElement) el.requestFullscreen?.();
      else document.exitFullscreen?.();
    }
  };

  const handleSaveWorkspace = () => {
    dispatch(saveWorkspace({
      savedAt: new Date().toISOString(),
      activeLayer,
      activeSidebarItem,
    }));
  };

  if (error) {
    return (
      <div className="relative flex-1 overflow-hidden flex items-center justify-center bg-secondary/30">
        <div className="text-center max-w-sm p-8">
          <div className="w-14 h-14 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
            <AlertTriangle size={24} className="text-destructive" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">WebGL Unavailable</h3>
          <p className="text-sm text-muted-foreground mb-4">
            CesiumJS requires WebGL rendering. Please open this app in a browser with WebGL support.
          </p>
          <button
            onClick={() => { setError(null); initialized.current = false; initViewer(); }}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors mx-auto"
          >
            <RefreshCw size={14} />
            Retry
          </button>
        </div>
        <LayerSwitcher />
      </div>
    );
  }

  return (
    <div className="relative flex-1 overflow-hidden">
      {/* Cesium globe */}
      <div id={containerId} className="absolute inset-0 w-full h-full" />

      {/* Layer switcher (top-right) */}
      <LayerSwitcher />

      {/* ── Map control cluster (right side, vertically centered) ── */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-20">
        <MapButton icon={Home} label="Go Home" onClick={handleHome} />
        <MapButton icon={RotateCcw} label="Reset View & Panels" onClick={handleReset} />
        <div className="w-full h-px bg-border/50 my-0.5" />
        <MapButton icon={Maximize} label="Fullscreen" onClick={handleFullscreen} />
      </div>

      {/* ── Save workspace button (bottom-right) ── */}
      <div className="absolute bottom-4 right-3 z-20">
        <button
          onClick={handleSaveWorkspace}
          className="
            flex items-center gap-1.5 px-3 py-2 rounded-xl
            bg-card/80 border border-border/60 backdrop-blur-sm
            text-xs font-semibold text-foreground
            hover:bg-card hover:border-border shadow-md transition-all
          "
          title="Save current workspace state"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
          </svg>
          Save Workspace
        </button>
      </div>
    </div>
  );
}
