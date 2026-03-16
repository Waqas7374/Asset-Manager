import { useRef, useEffect, useCallback } from "react";
import type { LayerType } from "@/types";

// Local terrain server URL — set VITE_TERRAIN_URL in .env
const TERRAIN_URL = import.meta.env.VITE_TERRAIN_URL ?? "http://localhost:8000";

// Default home position (world view)
const HOME_POSITION = { lon: 0, lat: 20, altitude: 20000000 };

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

      // ── Load local Cesium terrain server ──────────────────────────────
      // The server must expose a quantized-mesh terrain service at VITE_TERRAIN_URL.
      // Falls back to EllipsoidTerrainProvider if unreachable.
      let terrainProvider: any;
      try {
        terrainProvider = await Cesium.CesiumTerrainProvider.fromUrl(TERRAIN_URL, {
          requestWaterMask: false,
          requestVertexNormals: true,
        });
        console.log("[GeoVision] Local terrain loaded from", TERRAIN_URL);
      } catch (terrainErr) {
        console.warn("[GeoVision] Local terrain server unreachable — using flat ellipsoid.", terrainErr);
        terrainProvider = new Cesium.EllipsoidTerrainProvider();
      }

      const viewer = new Cesium.Viewer(container, {
        terrainProvider,
        imageryProvider: false as any,
        baseLayerPicker: false,
        geocoder: false,
        homeButton: false,      // we provide our own
        sceneModePicker: true,
        navigationHelpButton: false,
        animation: false,
        timeline: false,
        fullscreenButton: false, // we provide our own
        vrButton: false,
        selectionIndicator: false,
        infoBox: false,
        creditContainer: document.createElement("div"),
      });

      // Add OpenStreetMap base layer
      viewer.imageryLayers.addImageryProvider(
        new Cesium.OpenStreetMapImageryProvider({
          url: "https://tile.openstreetmap.org/",
          credit: "",
        })
      );

      // Hide Cesium credit bar
      try {
        (viewer as any).cesiumWidget.creditContainer.style.display = "none";
      } catch {
        // ignore
      }

      // Fly to home on start
      viewer.camera.flyTo({
        destination: Cesium.Cartesian3.fromDegrees(
          HOME_POSITION.lon,
          HOME_POSITION.lat,
          HOME_POSITION.altitude
        ),
        duration: 0,
      });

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
          layers.addImageryProvider(
            new Cesium.UrlTemplateImageryProvider({
              url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
              credit: "ESRI World Imagery",
            })
          );
          break;
        case "terrain":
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

  const flyHome = useCallback(async () => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    try {
      const Cesium = await import("cesium");
      viewer.camera.flyTo({
        destination: Cesium.Cartesian3.fromDegrees(
          HOME_POSITION.lon,
          HOME_POSITION.lat,
          HOME_POSITION.altitude
        ),
        duration: 1.5,
      });
    } catch (err) {
      console.error("FlyHome error:", err);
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

  return { viewerRef, initViewer, switchLayer, flyTo, flyHome };
}
