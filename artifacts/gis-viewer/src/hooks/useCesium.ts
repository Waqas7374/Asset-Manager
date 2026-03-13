import { useRef, useEffect, useCallback } from "react";
import type { LayerType } from "@/types";

export function useCesium(containerId: string) {
  const viewerRef = useRef<any>(null);
  const initializedRef = useRef(false);

  const initViewer = useCallback(async () => {
    if (initializedRef.current) return;

    try {
      const Cesium = await import("cesium");

      // Disable Ion completely — no Ion token
      (Cesium.Ion as any).defaultAccessToken = "";

      const container = document.getElementById(containerId);
      if (!container) return;

      const viewer = new Cesium.Viewer(container, {
        imageryProvider: false as any,
        baseLayerPicker: false,
        geocoder: false,
        homeButton: true,
        sceneModePicker: true,
        navigationHelpButton: false,
        animation: false,
        timeline: false,
        fullscreenButton: true,
        vrButton: false,
        selectionIndicator: false,
        infoBox: false,
        creditContainer: document.createElement("div"), // hide credits
      });

      // Add OpenStreetMap base layer
      viewer.imageryLayers.addImageryProvider(
        new Cesium.OpenStreetMapImageryProvider({
          url: "https://tile.openstreetmap.org/",
          credit: "",
        })
      );

      // Clean up default Cesium widget display
      try {
        (viewer as any).cesiumWidget.creditContainer.style.display = "none";
      } catch {
        // ignore
      }

      initializedRef.current = true;
      viewerRef.current = viewer;
      return viewer;
    } catch (err) {
      console.error("Cesium initialization error:", err);
    }
  }, [containerId]);

  const switchLayer = useCallback(async (layerType: LayerType) => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    try {
      const Cesium = await import("cesium");
      const layers = viewer.imageryLayers;
      layers.removeAll();

      switch (layerType) {
        case "osm":
          layers.addImageryProvider(
            new Cesium.OpenStreetMapImageryProvider({
              url: "https://tile.openstreetmap.org/",
              credit: "",
            })
          );
          break;
        case "satellite":
          // Use ESRI World Imagery (no key required)
          layers.addImageryProvider(
            new Cesium.UrlTemplateImageryProvider({
              url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
              credit: "ESRI World Imagery",
            })
          );
          break;
        case "terrain":
          // OpenTopoMap — topographic tiles
          layers.addImageryProvider(
            new Cesium.UrlTemplateImageryProvider({
              url: "https://tile.opentopomap.org/{z}/{x}/{y}.png",
              credit: "OpenTopoMap",
              maximumLevel: 17,
            })
          );
          break;
      }
    } catch (err) {
      console.error("Layer switch error:", err);
    }
  }, []);

  const flyTo = useCallback(async (lon: number, lat: number, altitude = 1000000) => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    try {
      const Cesium = await import("cesium");
      viewer.camera.flyTo({
        destination: Cesium.Cartesian3.fromDegrees(lon, lat, altitude),
        duration: 2,
      });
    } catch (err) {
      console.error("FlyTo error:", err);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (viewerRef.current && !viewerRef.current.isDestroyed()) {
        try {
          viewerRef.current.destroy();
        } catch {
          // ignore
        }
        viewerRef.current = null;
        initializedRef.current = false;
      }
    };
  }, []);

  return { viewerRef, initViewer, switchLayer, flyTo };
}
