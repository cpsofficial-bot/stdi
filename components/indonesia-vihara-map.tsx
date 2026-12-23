"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe2,
  HeartHandshake,
  MapPin,
  Maximize2,
  Minus,
  Mouse,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  BatikKawungPattern,
  ThaiCornerOrnament,
} from "@/components/cultural-ornaments";
import {
  addAreaLayers,
  buildAreas,
  clusterAreas,
  loadAreaShapes,
  PIN_ZOOM,
  type AreaCluster,
  type AreaVihara,
} from "@/lib/map-areas";
import { createLightPaths, type LightPaths } from "@/lib/map-light-paths";
import { layoutLabels, type PinLabel } from "@/lib/map-labels";
import { loadStdiMapStyle } from "@/lib/map-theme";
import { VIHARA_COORDINATES } from "@/lib/vihara-coordinates";

export interface MapViharaItem {
  id: number;
  namaVihara: string;
  alamat: string;
  kota: string;
  kepalaVihara: string | null;
}

interface IndonesiaViharaMapProps {
  viharaList: MapViharaItem[];
  sanghaCount: number;
  umatCountLabel?: string;
}

interface RegionDef {
  id: string;
  label: string;
  subtitle: string;
  islandGroup:
    | "Jabodetabek & Banten"
    | "Jawa Barat, Tengah & Timur"
    | "Sumatera"
    | "Bali, NTB, Sulawesi & Papua"
    | "Internasional";
  center: [number, number]; // [lat, lon]
  zoom: number;
  cities: string[];
  isInternational?: boolean;
}

const ISLAND_GROUP_ORDER: RegionDef["islandGroup"][] = [
  "Jabodetabek & Banten",
  "Jawa Barat, Tengah & Timur",
  "Sumatera",
  "Bali, NTB, Sulawesi & Papua",
  "Internasional",
];

const REGIONS: RegionDef[] = [
  {
    id: "jakarta",
    label: "Jakarta",
    subtitle: "DKI Jakarta",
    islandGroup: "Jabodetabek & Banten",
    center: [-6.155, 106.79],
    zoom: 11.4,
    cities: ["Jakarta"],
  },
  {
    id: "tangerang",
    label: "Tangerang",
    subtitle: "Kota, Kab. & Tangerang Selatan",
    islandGroup: "Jabodetabek & Banten",
    center: [-6.21, 106.59],
    zoom: 10.7,
    cities: ["Tangerang", "Sewan", "Sodong"],
  },
  {
    id: "bogor",
    label: "Bogor",
    subtitle: "Kota & Kabupaten Bogor",
    islandGroup: "Jabodetabek & Banten",
    center: [-6.54, 106.75],
    zoom: 10.5,
    cities: ["Bogor"],
  },
  {
    id: "bekasi",
    label: "Bekasi",
    subtitle: "Kota & Kabupaten Bekasi",
    islandGroup: "Jabodetabek & Banten",
    center: [-6.205, 106.974],
    zoom: 11.6,
    cities: ["Bekasi"],
  },
  {
    id: "bandung",
    label: "Bandung & Purwakarta",
    subtitle: "Jawa Barat",
    islandGroup: "Jawa Barat, Tengah & Timur",
    center: [-6.71, 107.54],
    zoom: 10.2,
    cities: ["Bandung", "Puwakarta", "Purwakarta"],
  },
  {
    id: "temanggung",
    label: "Temanggung",
    subtitle: "Kabupaten Temanggung, Jawa Tengah",
    islandGroup: "Jawa Barat, Tengah & Timur",
    center: [-7.242, 110.235],
    zoom: 11.5,
    cities: ["Temanggung"],
  },
  {
    id: "jepara",
    label: "Jepara",
    subtitle: "Kabupaten Jepara, Jawa Tengah",
    islandGroup: "Jawa Barat, Tengah & Timur",
    center: [-6.491, 110.868],
    zoom: 12.6,
    cities: ["Jepara"],
  },
  {
    id: "magelang-semarang",
    label: "Magelang & Semarang",
    subtitle: "Borobudur & Kab. Semarang",
    islandGroup: "Jawa Barat, Tengah & Timur",
    center: [-7.49, 110.33],
    zoom: 10.3,
    cities: ["Magelang", "Semarang"],
  },
  {
    id: "banyuwangi",
    label: "Banyuwangi",
    subtitle: "Kabupaten Banyuwangi, Jawa Timur",
    islandGroup: "Jawa Barat, Tengah & Timur",
    center: [-8.46, 114.2],
    zoom: 10.8,
    cities: ["Banyuwangi"],
  },
  {
    id: "medan",
    label: "Medan & Deli Serdang",
    subtitle: "Sumatera Utara",
    islandGroup: "Sumatera",
    center: [3.606, 98.685],
    zoom: 11.4,
    cities: ["Medan", "Deli Serdang"],
  },
  {
    id: "pekanbaru",
    label: "Pekanbaru",
    subtitle: "Riau",
    islandGroup: "Sumatera",
    center: [0.5085, 101.4045],
    zoom: 12.2,
    cities: ["Pekanbaru", "Riau"],
  },
  {
    id: "jambi",
    label: "Jambi",
    subtitle: "Kota Jambi",
    islandGroup: "Sumatera",
    center: [-1.6132, 103.6195],
    zoom: 12.4,
    cities: ["Jambi"],
  },
  {
    id: "bangka",
    label: "Bangka",
    subtitle: "Pangkalpinang",
    islandGroup: "Sumatera",
    center: [-2.1268, 106.1132],
    zoom: 12.2,
    cities: ["Bangka"],
  },
  {
    id: "belitung",
    label: "Belitung",
    subtitle: "Tanjungpandan",
    islandGroup: "Sumatera",
    center: [-2.7425, 107.6512],
    zoom: 12.2,
    cities: ["Belitung"],
  },
  {
    id: "bali",
    label: "Bali",
    subtitle: "Badung, Bali",
    islandGroup: "Bali, NTB, Sulawesi & Papua",
    center: [-8.8285, 115.1615],
    zoom: 12.2,
    cities: ["Bali"],
  },
  {
    id: "lombok",
    label: "Lombok",
    subtitle: "Lombok Utara, NTB",
    islandGroup: "Bali, NTB, Sulawesi & Papua",
    center: [-8.2345, 116.4185],
    zoom: 11.6,
    cities: ["Lombok"],
  },
  {
    id: "manado",
    label: "Manado",
    subtitle: "Sulawesi Utara",
    islandGroup: "Bali, NTB, Sulawesi & Papua",
    center: [1.4842, 124.8445],
    zoom: 12.5,
    cities: ["Manado"],
  },
  {
    id: "papua",
    label: "Papua",
    subtitle: "Sentani, Jayapura",
    islandGroup: "Bali, NTB, Sulawesi & Papua",
    center: [-2.5678, 140.5065],
    zoom: 12.2,
    cities: ["Papua"],
  },
  {
    id: "india",
    label: "Bodhgaya, India",
    subtitle: "Vihara Binaan Internasional",
    islandGroup: "Internasional",
    center: [24.6961, 84.9965],
    zoom: 12.5,
    cities: ["India"],
    isInternational: true,
  },
];

const INDONESIA_VIEW = {
  center: [118.0, -2.2] as [number, number], // [lon, lat]
  zoom: 3.9,
  pitch: 24,
};

// Area that must stay visible in the national view, [lon, lat]
const INDONESIA_EXTENT: [[number, number], [number, number]] = [
  [95.0, -10.8],
  [142.6, 6.2],
];

const ANIMATION_STORAGE_KEY = "stdi-map-animation";

/** Space covered by the floating glass panel on wide screens. */
function getPanelPadding() {
  const wide = window.innerWidth > 980;
  return { top: 0, bottom: 0, left: 0, right: wide ? 410 : 0 };
}

function getIndonesiaCamera(map: any) {
  const wide = window.innerWidth > 980;
  const camera = map.cameraForBounds(INDONESIA_EXTENT, {
    padding: wide
      ? { top: 56, bottom: 48, left: 76, right: 24 }
      : {
          top: 60,
          bottom: 40,
          left: 22,
          right: window.innerWidth > 680 ? 80 : 22, // room for the zoom slider
        },
  });
  return camera
    ? { center: camera.center, zoom: camera.zoom }
    : { center: INDONESIA_VIEW.center, zoom: INDONESIA_VIEW.zoom };
}

/**
 * Keeps the map around Indonesia: the national view is the furthest zoom-out,
 * and panning stops at the edges of that view.
 */
function lockToIndonesia(
  map: any,
  camera: { center: any; zoom: number }
) {
  const { lng, lat } = Array.isArray(camera.center)
    ? { lng: camera.center[0], lat: camera.center[1] }
    : camera.center;
  const container = map.getContainer();
  const worldSize = 512 * Math.pow(2, camera.zoom);
  // A little slack, so rounding never pushes the national view off centre
  const halfLon = (container.clientWidth / 2 / worldSize) * 360 * 1.02;
  const halfY = (container.clientHeight / 2 / worldSize) * 2 * Math.PI * 1.02;
  const toRadians = Math.PI / 180;
  const centerY = Math.log(Math.tan(Math.PI / 4 + (lat * toRadians) / 2));
  const latAt = (y: number) =>
    (2 * Math.atan(Math.exp(y)) - Math.PI / 2) / toRadians;
  map.setMinZoom(camera.zoom);
  map.setMaxBounds([
    [lng - halfLon, latAt(centerY - halfY)],
    [lng + halfLon, latAt(centerY + halfY)],
  ]);
}

const MAPLIBRE_VERSION = "4.7.1";
const MAPLIBRE_JS = `https://unpkg.com/maplibre-gl@${MAPLIBRE_VERSION}/dist/maplibre-gl.js`;
const MAPLIBRE_CSS = `https://unpkg.com/maplibre-gl@${MAPLIBRE_VERSION}/dist/maplibre-gl.css`;

declare global {
  interface Window {
    maplibregl?: any;
  }
}

let mapLibrePromise: Promise<any> | null = null;

function loadMapLibre(): Promise<any> {
  if (typeof window === "undefined") return Promise.reject(new Error("SSR"));
  if (window.maplibregl) return Promise.resolve(window.maplibregl);
  if (mapLibrePromise) return mapLibrePromise;

  mapLibrePromise = new Promise((resolve, reject) => {
    if (!document.querySelector(`link[href="${MAPLIBRE_CSS}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = MAPLIBRE_CSS;
      document.head.appendChild(link);
    }

    const existing = document.querySelector(
      `script[src="${MAPLIBRE_JS}"]`
    ) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener("load", () => resolve(window.maplibregl));
      existing.addEventListener("error", reject);
      return;
    }

    const script = document.createElement("script");
    script.src = MAPLIBRE_JS;
    script.async = true;
    script.onload = () => {
      if (window.maplibregl) resolve(window.maplibregl);
      else reject(new Error("MapLibre failed to initialize"));
    };
    script.onerror = reject;
    document.head.appendChild(script);
  });

  return mapLibrePromise;
}

export function IndonesiaViharaMap({
  viharaList,
  sanghaCount,
  umatCountLabel = "15.000+",
}: IndonesiaViharaMapProps) {
  const regionGroups = useMemo(() => {
    return REGIONS.map((region) => {
      const items = viharaList
        .filter((v) =>
          region.cities.some(
            (city) => city.toLowerCase() === v.kota.trim().toLowerCase()
          )
        )
        .map((v) => ({
          ...v,
          coords: VIHARA_COORDINATES[v.id] ?? region.center,
        }));
      return { ...region, items, count: items.length };
    }).filter((r) => r.count > 0);
  }, [viharaList]);

  const [selectedRegionId, setSelectedRegionId] = useState<string | null>(null);
  const [selectedViharaId, setSelectedViharaId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const [zoomLevel, setZoomLevel] = useState<number>(INDONESIA_VIEW.zoom);
  const [homeZoom, setHomeZoom] = useState<number>(INDONESIA_VIEW.zoom);
  const [areaShapes, setAreaShapes] = useState<any>(null);
  const [clusters, setClusters] = useState<AreaCluster[]>([]);
  // Zoomed in: a pin per vihara instead of a counter per area
  const [showPins, setShowPins] = useState(false);
  const [scrollActive, setScrollActive] = useState(false);
  const [flightsEnded, setFlightsEnded] = useState(0);
  const [animated, setAnimated] = useState(false);

  // Follow the device's motion setting unless the visitor chose otherwise
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(ANIMATION_STORAGE_KEY);
    } catch {
      // Storage unavailable: use the device setting
    }
    setAnimated(
      saved
        ? saved === "on"
        : !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const toggleAnimation = () => {
    const next = !animated;
    setAnimated(next);
    try {
      window.localStorage.setItem(ANIMATION_STORAGE_KEY, next ? "on" : "off");
    } catch {
      // Choice simply won't be remembered
    }
  };

  const MIN_ZOOM = homeZoom;
  const MAX_ZOOM = 16;

  // Refs to coordinate manual zoom-out auto-reset without fighting flyTo
  const isFlyingRef = useRef(false);
  const skipNextFlyRef = useRef(false);
  const selectedRegionRef = useRef<string | null>(null);
  const selectedViharaRef = useRef<number | null>(null);
  selectedRegionRef.current = selectedRegionId;
  selectedViharaRef.current = selectedViharaId;

  const handleSliderZoom = (nextZoom: number) => {
    const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nextZoom));
    setZoomLevel(clamped);
    const map = mapInstanceRef.current;
    if (map) {
      isFlyingRef.current = false;
      map.jumpTo({ zoom: clamped });
    }
  };

  const handleStepZoom = (delta: number) => {
    const map = mapInstanceRef.current;
    if (!map) return;
    isFlyingRef.current = false;
    const target = Math.max(
      MIN_ZOOM,
      Math.min(MAX_ZOOM, map.getZoom() + delta)
    );
    map.easeTo({ zoom: target, duration: 320 });
  };

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const pinLabelsRef = useRef<PinLabel[]>([]);
  const lightPathsRef = useRef<LightPaths | null>(null);
  const openAreaRef = useRef<(viharaId: number) => void>(() => {});
  const boundsReleasedRef = useRef(false);
  const splitLayoutRef = useRef<HTMLDivElement | null>(null);
  const markerSetRef = useRef<string>("");
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const activeRegion = useMemo(
    () => regionGroups.find((r) => r.id === selectedRegionId) ?? null,
    [regionGroups, selectedRegionId]
  );

  const activeVihara = useMemo(() => {
    if (!activeRegion || selectedViharaId === null) return null;
    return activeRegion.items.find((v) => v.id === selectedViharaId) ?? null;
  }, [activeRegion, selectedViharaId]);

  const groupedDropdown = useMemo(
    () =>
      ISLAND_GROUP_ORDER.map((group) => ({
        group,
        regions: regionGroups.filter((r) => r.islandGroup === group),
      })).filter((g) => g.regions.length > 0),
    [regionGroups]
  );

  const activeIndex = useMemo(
    () => regionGroups.findIndex((r) => r.id === selectedRegionId),
    [regionGroups, selectedRegionId]
  );

  const isAllMode = !activeRegion;

  const allViharaWithRegion = useMemo(() => {
    return regionGroups.flatMap((region) =>
      region.items.map((item) => ({
        ...item,
        regionId: region.id,
        regionLabel: region.label,
      }))
    );
  }, [regionGroups]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allViharaWithRegion
      .filter(
        (v) =>
          v.namaVihara.toLowerCase().includes(q) ||
          v.kota.toLowerCase().includes(q) ||
          v.alamat.toLowerCase().includes(q) ||
          (v.kepalaVihara && v.kepalaVihara.toLowerCase().includes(q))
      )
      .slice(0, 12);
  }, [allViharaWithRegion, searchQuery]);

  const domesticViharas = useMemo<AreaVihara[]>(
    () =>
      regionGroups
        .filter((region) => !region.isInternational)
        .flatMap((region) =>
          region.items.map((v) => ({
            id: v.id,
            regionId: region.id,
            city: v.kota,
            coords: v.coords,
          }))
        ),
    [regionGroups]
  );
  const areas = useMemo(
    () => (areaShapes ? buildAreas(areaShapes, domesticViharas) : []),
    [areaShapes, domesticViharas]
  );

  // Keeps the current list when the grouping is unchanged, so markers stay put
  const regroupMarkers = (zoom: number) => {
    setShowPins(zoom >= PIN_ZOOM);
    if (zoom >= PIN_ZOOM) return;
    const next = clusterAreas(areas, zoom);
    const signature = (list: AreaCluster[]) => list.map((c) => c.key).join("|");
    setClusters((prev) => (signature(prev) === signature(next) ? prev : next));
  };

  const flyToIndonesia = () => {
    const map = mapInstanceRef.current;
    if (!map) return;
    const camera = getIndonesiaCamera(map);
    regroupMarkers(camera.zoom);
    isFlyingRef.current = true;
    map.flyTo({
      ...camera,
      pitch: INDONESIA_VIEW.pitch,
      bearing: 0,
      duration: 1500,
      essential: true,
    });
  };

  // A counter with one region opens it; otherwise zoom in until its pins show
  const openCluster = (cluster: AreaCluster) => {
    const map = mapInstanceRef.current;
    if (!map) return;
    if (cluster.regionIds.length === 1) {
      selectRegion(cluster.regionIds[0]);
      return;
    }
    const coords = domesticViharas
      .filter((v) => cluster.viharaIds.includes(v.id))
      .map((v) => v.coords);
    const lats = coords.map((c) => c[0]);
    const lons = coords.map((c) => c[1]);
    const camera = map.cameraForBounds(
      [
        [Math.min(...lons), Math.min(...lats)],
        [Math.max(...lons), Math.max(...lats)],
      ],
      { padding: 60, maxZoom: 11 }
    );
    if (!camera) return;
    setShowPins(true);
    isFlyingRef.current = true;
    map.flyTo({
      center: camera.center,
      zoom: Math.max(camera.zoom, PIN_ZOOM + 0.2),
      pitch: 32,
      duration: 1400,
      essential: true,
    });
  };
  openAreaRef.current = (viharaId) => {
    const cluster = clusters.find((c) => c.viharaIds.includes(viharaId));
    if (cluster) openCluster(cluster);
  };

  const selectRegion = (regionId: string | null) => {
    if (regionId === null && selectedRegionId === null) flyToIndonesia();
    skipNextFlyRef.current = false;
    setSelectedRegionId(regionId);
    setSelectedViharaId(null);
    setSearchQuery("");
    setDropdownOpen(false);
  };

  const selectViharaFromSearch = (regionId: string, viharaId: number) => {
    skipNextFlyRef.current = false;
    setSelectedRegionId(regionId);
    setSelectedViharaId(viharaId);
    setSearchQuery("");
    setDropdownOpen(false);
  };

  const stepRegion = (delta: number) => {
    if (regionGroups.length === 0) return;
    const base = activeIndex === -1 ? (delta > 0 ? -1 : 0) : activeIndex;
    const next = (base + delta + regionGroups.length) % regionGroups.length;
    selectRegion(regionGroups[next].id);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutside = (event: globalThis.MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  // Initialize MapLibre GL Semi-3D Map
  useEffect(() => {
    let cancelled = false;

    Promise.all([loadMapLibre(), loadStdiMapStyle()])
      .then(([maplibregl, style]) => {
        if (cancelled || !mapContainerRef.current || mapInstanceRef.current)
          return;

        const map = new maplibregl.Map({
          container: mapContainerRef.current,
          style,
          center: INDONESIA_VIEW.center,
          zoom: INDONESIA_VIEW.zoom,
          renderWorldCopies: false,
          pitch: INDONESIA_VIEW.pitch,
          maxPitch: 60,
          scrollZoom: false, // switched on by clicking the map
          attributionControl: false,
        });

        map.addControl(
          new maplibregl.AttributionControl({ compact: true }),
          "bottom-left"
        );

        const homeCamera = () => {
          map.setMaxBounds(null);
          map.setMinZoom(0);
          map.setPadding(getPanelPadding());
          const camera = getIndonesiaCamera(map);
          setHomeZoom(camera.zoom);
          return camera;
        };
        const start = homeCamera();
        map.jumpTo(start);
        lockToIndonesia(map, start);

        map.on("resize", () => {
          if (cancelled) return;
          const camera = homeCamera();
          if (selectedRegionRef.current === null) map.jumpTo(camera);
          if (!boundsReleasedRef.current) lockToIndonesia(map, camera);
        });

        map.on("zoom", () => {
          if (cancelled) return;
          const z = Number(map.getZoom().toFixed(2));
          setZoomLevel(z);

          // Auto-show all vihara when user manually zooms out
          if (!isFlyingRef.current) {
            if (selectedViharaRef.current !== null && z < 11.8) {
              skipNextFlyRef.current = true;
              setSelectedViharaId(null);
            }
            if (selectedRegionRef.current !== null && z < PIN_ZOOM) {
              skipNextFlyRef.current = true;
              setSelectedViharaId(null);
              setSelectedRegionId(null);
            }
          }
        });

        map.on("moveend", () => {
          isFlyingRef.current = false;
          if (!cancelled) setFlightsEnded((n) => n + 1);
        });

        // Markers can appear as soon as the style is in, before every tile loads
        map.once("style.load", () => {
          if (!cancelled) {
            mapInstanceRef.current = map;
            lightPathsRef.current = createLightPaths(map);
            setZoomLevel(Number(map.getZoom().toFixed(2)));
            setMapReady(true);
          }
        });
      })
      .catch(() => {
        // Fallback silently if offline
      });

    return () => {
      cancelled = true;
      lightPathsRef.current?.destroy();
      lightPathsRef.current = null;
      markerSetRef.current = "";
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Fly camera smoothly when region or specific vihara changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !mapReady) return;

    const comingFromAbroad =
      boundsReleasedRef.current && !activeRegion?.isInternational;

    // Leave the Indonesia limits only for the vihara abroad (Bodhgaya, India)
    if (activeRegion?.isInternational) {
      boundsReleasedRef.current = true;
      map.setMaxBounds(null);
      map.setMinZoom(0);
    }
    // Lock again only once the flight home has landed, so the map doesn't jump
    const lockAfterFlight = () => {
      if (!comingFromAbroad) return;
      map.once("moveend", () => {
        if (mapInstanceRef.current !== map) return;
        const region = regionGroups.find(
          (r) => r.id === selectedRegionRef.current
        );
        if (region?.isInternational) return;
        boundsReleasedRef.current = false;
        lockToIndonesia(map, getIndonesiaCamera(map));
      });
    };

    // If selection cleared via manual zoom-out, don't snap the camera back
    if (skipNextFlyRef.current) {
      skipNextFlyRef.current = false;
      if (!comingFromAbroad) return;
    }

    if (activeRegion) setShowPins(true);

    if (activeVihara) {
      const [lat, lon] = activeVihara.coords;
      isFlyingRef.current = true;
      map.flyTo({
        center: [lon, lat],
        zoom: 14.5,
        pitch: 48,
        bearing: -6,
        duration: 1300,
        essential: true,
      });
      lockAfterFlight();
      return;
    }

    if (!activeRegion) {
      flyToIndonesia();
      lockAfterFlight();
      return;
    }

    const [lat, lon] = activeRegion.center;
    isFlyingRef.current = true;
    map.flyTo({
      center: [lon, lat],
      zoom: activeRegion.zoom,
      pitch: 40,
      bearing: -4,
      duration: 1500,
      essential: true,
    });
    lockAfterFlight();
  }, [activeRegion, activeVihara, mapReady]);

  // Follow manual zooming. Flights group markers for their destination up front,
  // so they are not rebuilt on every frame of the way there.
  useEffect(() => {
    if (!mapReady || isFlyingRef.current) return;
    regroupMarkers(zoomLevel);
  }, [areas, zoomLevel, flightsEnded, mapReady]);

  useEffect(() => {
    let cancelled = false;
    loadAreaShapes().then((shapes) => {
      if (!cancelled) setAreaShapes(shapes);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !mapReady || !areaShapes || map.getSource("vihara-areas")) return;
    addAreaLayers(map, areaShapes, (id) => openAreaRef.current(id));
  }, [areaShapes, mapReady]);

  // Scrolling moves the page until the map is clicked. Touch screens work the
  // same way: one finger scrolls the page until the map is tapped.
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !mapReady) return;
    if (scrollActive) map.scrollZoom.enable();
    else map.scrollZoom.disable();
    if (scrollActive || !window.matchMedia("(pointer: coarse)").matches) {
      map.dragPan.enable();
    } else {
      map.dragPan.disable();
    }
  }, [scrollActive, mapReady]);

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;
    // Capture phase: markers stop their clicks from travelling further
    const activate = () => setScrollActive(true);
    container.addEventListener("click", activate, true);
    return () => container.removeEventListener("click", activate, true);
  }, []);

  useEffect(() => {
    const layout = splitLayoutRef.current;
    if (!scrollActive || !layout) return;
    const stop = () => setScrollActive(false);
    const onPointerDown = (event: PointerEvent) => {
      if (!layout.contains(event.target as Node)) stop();
    };
    const onPointerLeave = (event: PointerEvent) => {
      if (event.pointerType === "mouse") stop();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") stop();
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop();
    });
    observer.observe(layout);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    layout.addEventListener("pointerleave", onPointerLeave);
    return () => {
      observer.disconnect();
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      layout.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [scrollActive]);

  useEffect(() => {
    lightPathsRef.current?.setAnimated(animated);
  }, [animated, mapReady]);

  // Render markers: a counter per area, or a pin per vihara when zoomed in
  useEffect(() => {
    const map = mapInstanceRef.current;
    const maplibregl = window.maplibregl;
    if (!map || !maplibregl || !mapReady) return;
    if (!showPins && clusters.length === 0) return; // outlines still loading

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];
    pinLabelsRef.current = [];

    // Play the entrance only for a new set of markers, not when one is selected
    const markerSet =
      showPins ? "pins" : clusters.map((c) => c.key).join("|");
    const isNewSet = markerSetRef.current !== markerSet;
    const isFirstSet = markerSetRef.current === "";
    markerSetRef.current = markerSet;
    const applyEntrance = (el: HTMLElement, index: number) => {
      if (!isNewSet) return;
      el.classList.add("is-entering");
      el.style.setProperty(
        "--pin-delay",
        `${isFirstSet ? 500 + index * 90 : index * 35}ms`
      );
    };

    if (!showPins) {
      clusters.forEach((cluster, index) => {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "ml-cluster-pin ml-area-count";
        el.innerHTML = `
          <span class="ml-pin-orb">${cluster.viharaIds.length}</span>
          <span class="ml-pin-tag">${cluster.label}</span>
        `;
        applyEntrance(el, index);
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          openCluster(cluster);
        });

        const [lat, lon] = cluster.center;
        // Sits just above the area, so the counter doesn't hide its shape
        const marker = new maplibregl.Marker({
          element: el,
          anchor: "bottom",
          offset: [0, -5],
        })
          .setLngLat([lon, lat])
          .addTo(map);
        // Set after creation: MapLibre replaces the label with "Map marker"
        el.setAttribute(
          "aria-label",
          `${cluster.label}: ${cluster.viharaIds.length} vihara`
        );
        markersRef.current.push(marker);
      });
    } else {
      // Zoomed in: every vihara at its real address
      allViharaWithRegion.forEach((vihara, index) => {
        const isSelected = vihara.id === selectedViharaId;
        const el = document.createElement("button");
        el.type = "button";
        el.className = `ml-vihara-pin ${isSelected ? "is-selected" : ""}`;
        el.innerHTML = `
          <span class="ml-pin-ripple"></span>
          <span class="ml-vihara-dot"></span>
          <span class="ml-vihara-label">${vihara.namaVihara}</span>
        `;
        applyEntrance(el, Math.min(index, 12));
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          selectViharaFromSearch(vihara.regionId, vihara.id);
        });

        const [lat, lon] = vihara.coords;
        const marker = new maplibregl.Marker({ element: el, anchor: "bottom" })
          .setLngLat([lon, lat])
          .addTo(map);
        el.setAttribute("aria-label", vihara.namaVihara);
        markersRef.current.push(marker);
        pinLabelsRef.current.push({
          el,
          lngLat: [lon, lat],
          regionId: vihara.regionId,
          isSelected,
        });
      });
      layoutLabels(map, pinLabelsRef.current, activeRegion?.id ?? null);
    }
  }, [
    activeRegion,
    allViharaWithRegion,
    clusters,
    domesticViharas,
    showPins,
    selectedViharaId,
    mapReady,
  ]);

  // Light paths belong to the national view; zoomed in, they only distract
  const isNationalView =
    isAllMode && !showPins && zoomLevel <= homeZoom + 0.3;
  useEffect(() => {
    lightPathsRef.current?.setPoints(
      isNationalView ? clusters.map(({ center: [lat, lon] }) => [lon, lat]) : []
    );
  }, [clusters, isNationalView, mapReady]);

  // Names find free space again whenever the camera comes to rest
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !mapReady || !showPins) return;
    const update = () =>
      layoutLabels(map, pinLabelsRef.current, selectedRegionRef.current);
    map.on("moveend", update);
    document.fonts?.ready.then(update); // widths change once the font is in
    return () => map.off("moveend", update);
  }, [mapReady, showPins]);

  return (
    <section
      className="map-hero-section map-seamless"
      aria-label="Peta persebaran vihara STDI"
    >
      <div className="map-seamless-bg" aria-hidden="true">
        <BatikKawungPattern
          id="batik-map-stage"
          color="#B45309"
          opacity={0.055}
        />
      </div>

      {/* Centered Header + Summary Counters directly on page */}
      <div className="wrap map-stage-header">
        <div className="map-header-copy">
          <h1>
            Jejaring Dhamma <em>dari Sumatera hingga Papua.</em>
          </h1>
          <p>
            Kota dan kabupaten yang memiliki vihara STDI disorot pada peta. Klik
            wilayahnya atau perbesar peta untuk melihat titik setiap vihara.
          </p>
        </div>

        {/* Centered Summary Counters (Vihara, Sangha, Umat) */}
        <div
          className="map-summary-cards"
          role="region"
          aria-label="Ringkasan statistik STDI"
        >
          <Link href="/vihara" className="map-stat-card">
            <span className="map-stat-icon">
              <Building2 size={18} />
            </span>
            <div>
              <strong>{viharaList.length}</strong>
              <span>Vihara &amp; Cetiya</span>
            </div>
          </Link>

          <Link href="/sangha" className="map-stat-card">
            <span className="map-stat-icon">
              <Users size={18} />
            </span>
            <div>
              <strong>{sanghaCount}</strong>
              <span>Anggota Sangha</span>
            </div>
          </Link>

          <div className="map-stat-card">
            <span className="map-stat-icon">
              <HeartHandshake size={18} />
            </span>
            <div>
              <strong>{umatCountLabel}</strong>
              <span>Umat &amp; Simpatisan</span>
            </div>
          </div>
        </div>
      </div>

      {/* Seamless Split: Wide 3D Map (Left) + Region Selector & Details (Right) */}
      <div className="map-split-layout" ref={splitLayoutRef}>
        <div
          className={[
            "maplibre-bleed",
            animated ? "is-animated" : "",
            scrollActive ? "is-scroll-active" : "",
          ].join(" ")}
        >
          <div ref={mapContainerRef} className="maplibre-canvas" />
          <div className="maplibre-feather-top" aria-hidden="true" />
          <div className="maplibre-feather-bottom" aria-hidden="true" />
          {!mapReady && (
            <div className="maplibre-loading">
              <span>Memuat peta interaktif Indonesia...</span>
            </div>
          )}

          {/* Floating Region Indicator Badge */}
          <div className="map-floating-status">
            <span className="map-status-dot" />
            <span>
              {activeVihara
                ? activeVihara.namaVihara
                : activeRegion
                ? `Peta Kota ${activeRegion.label} · ${activeRegion.count} Vihara`
                : `Seluruh Indonesia · ${viharaList.length} Vihara`}
            </span>
          </div>

          <button
            type="button"
            className="map-animation-toggle"
            aria-label={animated ? "Jeda animasi peta" : "Putar animasi peta"}
            onClick={toggleAnimation}
          >
            {animated ? <Pause size={13} /> : <Play size={13} />}
            <span>{animated ? "Jeda animasi" : "Putar animasi"}</span>
          </button>

          {mapReady &&
            (scrollActive ? (
              <button
                type="button"
                className="map-scroll-hint"
                onClick={() => setScrollActive(false)}
              >
                <Mouse size={15} />
                <span className="for-mouse">
                  Scroll ke atas: perbesar · ke bawah: perkecil · Klik tahan:
                  geser peta
                </span>
                <span className="for-touch">
                  Cubit: zoom · Usap: geser peta
                </span>
                <strong>
                  <X size={12} /> Selesai
                </strong>
              </button>
            ) : (
              <div className="map-scroll-hint">
                <Mouse size={15} />
                <span className="for-mouse">
                  Klik peta sekali, lalu putar scroll mouse untuk zoom
                </span>
                <span className="for-touch">
                  Ketuk peta sekali, lalu cubit untuk zoom
                </span>
              </div>
            ))}

          {mapReady && (!isAllMode || zoomLevel > homeZoom + 0.3) && (
            <button
              type="button"
              className="map-reset-btn"
              onClick={() => selectRegion(null)}
            >
              <Maximize2 size={14} />
              <span>Lihat seluruh peta</span>
            </button>
          )}

          {/* Custom STDI Vertical Zoom Slider Control */}
          <div
            className="map-zoom-control"
            role="group"
            aria-label="Kontrol zoom peta"
          >
            <button
              type="button"
              className="map-zoom-btn"
              aria-label="Perbesar peta"
              onClick={() => handleStepZoom(1)}
              disabled={zoomLevel >= MAX_ZOOM}
            >
              <Plus size={15} />
            </button>

            <div className="map-zoom-slider-track">
              <div
                className="map-zoom-slider-fill"
                style={{
                  height: `${Math.max(
                    0,
                    Math.min(
                      100,
                      ((zoomLevel - MIN_ZOOM) / (MAX_ZOOM - MIN_ZOOM)) * 100
                    )
                  ).toFixed(1)}%`,
                }}
              />
              <input
                type="range"
                min={MIN_ZOOM}
                max={MAX_ZOOM}
                step={0.1}
                value={zoomLevel}
                onChange={(e) => handleSliderZoom(Number(e.target.value))}
                aria-label="Geser untuk mengatur zoom peta"
                className="map-zoom-range"
              />
            </div>

            <button
              type="button"
              className="map-zoom-btn"
              aria-label="Perkecil peta"
              onClick={() => handleStepZoom(-1)}
              disabled={zoomLevel <= MIN_ZOOM}
            >
              <Minus size={15} />
            </button>
          </div>
        </div>

        {/* Right Side Panel: Search Vihara + Structured Region Selector + Detail Area */}
        <div className="map-side-panel">
          <div className="map-selector-bar map-selector-compact">
            {/* Search Vihara Input */}
            <div className="map-search-box">
              <Search size={15} className="map-search-icon" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama vihara atau kota..."
                aria-label="Cari nama vihara"
                className="map-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="map-search-clear"
                  aria-label="Hapus pencarian"
                  onClick={() => setSearchQuery("")}
                >
                  <X size={13} />
                </button>
              )}
            </div>

            <div className="map-selector-top-row">
              <div className="map-selector-label">
                <MapPin size={14} />
                <span>Wilayah Persebaran</span>
              </div>
              <div className="map-step-buttons" aria-label="Navigasi wilayah">
                {(!isAllMode || zoomLevel > homeZoom + 0.5) && (
                  <button
                    type="button"
                    className="map-step-btn"
                    aria-label="Tampilkan semua wilayah"
                    title="Kembali ke seluruh Indonesia"
                    onClick={() => selectRegion(null)}
                  >
                    <RotateCcw size={14} />
                  </button>
                )}
                <button
                  type="button"
                  className="map-step-btn"
                  aria-label="Wilayah sebelumnya"
                  onClick={() => stepRegion(-1)}
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  type="button"
                  className="map-step-btn"
                  aria-label="Wilayah berikutnya"
                  onClick={() => stepRegion(1)}
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>

            <div className="map-dropdown-wrap" ref={dropdownRef}>
              <button
                type="button"
                className={`map-dropdown-trigger ${
                  dropdownOpen ? "is-open" : ""
                }`}
                aria-expanded={dropdownOpen}
                aria-haspopup="listbox"
                onClick={() => setDropdownOpen((o) => !o)}
              >
                <span className="map-dropdown-value">
                  {activeRegion ? (
                    <>
                      {activeRegion.isInternational && <Globe2 size={14} />}
                      <strong>{activeRegion.label}</strong>
                      <small>{activeRegion.count} vihara</small>
                    </>
                  ) : (
                    <>
                      <Sparkles size={14} />
                      <strong>Semua Wilayah Indonesia</strong>
                      <small>{viharaList.length} vihara</small>
                    </>
                  )}
                </span>
                <ChevronDown
                  size={16}
                  className={`map-dropdown-chevron ${
                    dropdownOpen ? "is-open" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div
                  className="map-dropdown-menu map-dropdown-menu-down"
                  role="listbox"
                  aria-label="Daftar wilayah persebaran vihara STDI"
                >
                  <div className="map-dropdown-group">
                    <button
                      type="button"
                      role="option"
                      aria-selected={isAllMode}
                      className={`map-dropdown-option ${
                        isAllMode ? "is-selected" : ""
                      }`}
                      onClick={() => selectRegion(null)}
                    >
                      <span className="map-dropdown-opt-text">
                        <strong>Semua Wilayah (Tampilan Penuh)</strong>
                        <small>Lihat peta seluruh Indonesia</small>
                      </span>
                      <span className="map-dropdown-opt-count">
                        {viharaList.length}
                      </span>
                    </button>
                  </div>

                  {groupedDropdown.map(({ group, regions }) => (
                    <div key={group} className="map-dropdown-group">
                      <div className="map-dropdown-group-title">{group}</div>
                      {regions.map((region) => {
                        const isSelected = region.id === selectedRegionId;
                        return (
                          <button
                            key={region.id}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            className={`map-dropdown-option ${
                              isSelected ? "is-selected" : ""
                            }`}
                            onClick={() => selectRegion(region.id)}
                          >
                            <span className="map-dropdown-opt-text">
                              <strong>{region.label}</strong>
                              <small>{region.subtitle}</small>
                            </span>
                            <span className="map-dropdown-opt-count">
                              {region.count}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Detail Panel cleanly integrated on right side */}
          <aside
            key={
              searchQuery.trim()
                ? "search"
                : activeVihara
                ? `v-${activeVihara.id}`
                : activeRegion?.id ?? "all"
            }
            className="map-popup-card map-detail-seamless"
            aria-live="polite"
          >
            {searchQuery.trim() ? (
              <>
                <div className="map-popup-top">
                  <div>
                    <span className="map-popup-badge">
                      <Search size={12} /> {searchResults.length} HASIL PENCARIAN
                    </span>
                    <h2>Hasil Pencarian</h2>
                    <p>
                      Klik nama vihara untuk langsung zoom ke lokasinya di peta.
                    </p>
                  </div>
                </div>

                {searchResults.length > 0 ? (
                  <ul className="map-popup-list map-popup-list-side">
                    {searchResults.map((v) => (
                      <li key={v.id} className="is-clickable">
                        <button
                          type="button"
                          onClick={() =>
                            selectViharaFromSearch(v.regionId, v.id)
                          }
                        >
                          <strong>{v.namaVihara}</strong>
                          <span>
                            {v.kota}
                            {v.kepalaVihara ? ` · ${v.kepalaVihara}` : ""}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="map-search-empty">
                    Tidak ditemukan vihara untuk &ldquo;{searchQuery}&rdquo;.
                  </p>
                )}
              </>
            ) : activeVihara ? (
              <>
                <div className="map-popup-top">
                  <div>
                    <span className="map-popup-badge">
                      <MapPin size={12} /> {activeVihara.kota.toUpperCase()}
                    </span>
                    <h2>{activeVihara.namaVihara}</h2>
                    <p>{activeVihara.kepalaVihara ?? "Vihara Binaan STDI"}</p>
                  </div>
                  <button
                    type="button"
                    className="map-popup-close"
                    aria-label="Kembali ke daftar kota"
                    onClick={() => setSelectedViharaId(null)}
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="map-vihara-detail-box">
                  <small>ALAMAT LENGKAP</small>
                  <p>{activeVihara.alamat}</p>
                </div>

                <div className="map-popup-actions">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${activeVihara.namaVihara} ${activeVihara.alamat}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-light map-popup-cta"
                  >
                    Buka di Google Maps <ExternalLink size={14} />
                  </a>
                  <button
                    type="button"
                    className="map-popup-back-btn"
                    onClick={() => setSelectedViharaId(null)}
                  >
                    ← Semua vihara di {activeRegion?.label}
                  </button>
                </div>
              </>
            ) : activeRegion ? (
              <>
                <div className="map-popup-top">
                  <div>
                    <span className="map-popup-badge">
                      <MapPin size={12} /> {activeRegion.count} VIHARA
                    </span>
                    <h2>{activeRegion.label}</h2>
                    <p>Klik nama vihara atau titik peta untuk detail.</p>
                  </div>
                  <button
                    type="button"
                    className="map-popup-close"
                    aria-label="Kembali ke seluruh Indonesia"
                    onClick={() => selectRegion(null)}
                  >
                    <X size={16} />
                  </button>
                </div>

                <ul className="map-popup-list map-popup-list-side">
                  {activeRegion.items.map((v) => (
                    <li key={v.id} className="is-clickable">
                      <button
                        type="button"
                        onClick={() => setSelectedViharaId(v.id)}
                      >
                        <strong>{v.namaVihara}</strong>
                        <span>{v.kepalaVihara ? v.kepalaVihara : v.kota}</span>
                      </button>
                    </li>
                  ))}
                </ul>

                <Link href="/vihara" className="button-light map-popup-cta">
                  Buka Direktori Lengkap <ArrowRight size={15} />
                </Link>
              </>
            ) : (
              <div className="map-popup-empty">
                <span className="map-popup-badge">
                  <Sparkles size={12} /> SEMUA WILAYAH AKTIF
                </span>
                <h2>Persebaran Nasional STDI</h2>
                <p>
                  Menampilkan <strong>{viharaList.length} vihara</strong> di{" "}
                  <strong>{regionGroups.length} wilayah</strong>. Klik
                  wilayah berwarna di peta atau pilih kota pada dropdown untuk
                  melihat titik dan alamat tiap vihara.
                </p>
                <ul className="map-area-legend">
                  <li>
                    <span className="map-area-swatch is-active" /> Ada vihara
                  </li>
                  <li>
                    <span className="map-area-swatch" /> Belum ada vihara
                  </li>
                </ul>
                <Link href="/vihara" className="button-light map-popup-cta">
                  Lihat Semua {viharaList.length} Vihara{" "}
                  <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
