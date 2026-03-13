import { useEffect, useRef, useState } from "react";
import { useCesium } from "@/hooks/useCesium";
import { useApp } from "@/context/AppContext";
import { LayerSwitcher } from "./LayerSwitcher";
import { AlertTriangle, RefreshCw } from "lucide-react";

export function MapViewer() {
  const containerId = "cesiumContainer";
  const { viewerRef, initViewer, switchLayer } = useCesium(containerId);
  const { activeLayer } = useApp();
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
      <div id={containerId} className="absolute inset-0 w-full h-full" />
      <LayerSwitcher />
    </div>
  );
}
