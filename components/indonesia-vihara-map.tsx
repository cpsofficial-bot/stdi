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
  Minus,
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
  zoomDesktop: 3.9,
  zoomMobile: 2.85,
  pitch: 24,
  bearing: 0,
};

function getInitialIndonesiaZoom(): number {
  if (typeof window !== "undefined" && window.innerWidth < 768) {
    return INDONESIA_VIEW.zoomMobile;
  }
  return INDONESIA_VIEW.zoomDesktop;
}

// Lock map panning & zooming to Indonesian archipelago bounds
const INDONESIA_BOUNDS: [[number, number], [number, number]] = [
  [90.5, -14.0], // Southwest (West of Aceh / South of NTT)
  [145.5, 9.5],  // Northeast (East of Papua / North of Sulawesi)
];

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
  const [zoomLevel, setZoomLevel] = useState<number>(INDONESIA_VIEW.zoomDesktop);

  const MIN_ZOOM = 2.5;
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

  const selectRegion = (regionId: string | null) => {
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

    loadMapLibre()
      .then((maplibregl) => {
        if (cancelled || !mapContainerRef.current || mapInstanceRef.current)
          return;

        const map = new maplibregl.Map({
          container: mapContainerRef.current,
          style: "https://tiles.openfreemap.org/styles/liberty",
          center: INDONESIA_VIEW.center,
          zoom: getInitialIndonesiaZoom(),
          minZoom: 2.5,
          maxBounds: INDONESIA_BOUNDS,
          pitch: INDONESIA_VIEW.pitch,
          bearing: INDONESIA_VIEW.bearing,
          maxPitch: 60,
          cooperativeGestures: true,
          locale: {
            "CooperativeGesturesHandler.WindowsHelpText":
              "Gunakan Ctrl + scroll untuk memperbesar peta",
            "CooperativeGesturesHandler.MacHelpText":
              "Gunakan ⌘ + scroll untuk memperbesar peta",
            "CooperativeGesturesHandler.MobileHelpText":
              "Gunakan dua jari untuk menggeser peta",
          },
          attributionControl: false,
        });

        map.addControl(
          new maplibregl.AttributionControl({ compact: true }),
          "bottom-right"
        );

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
            if (selectedRegionRef.current !== null && z < 6.8) {
              skipNextFlyRef.current = true;
              setSelectedViharaId(null);
              setSelectedRegionId(null);
            }
          }
        });

        map.on("moveend", () => {
          isFlyingRef.current = false;
        });

        map.on("load", () => {
          if (!cancelled) {
            mapInstanceRef.current = map;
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

    // Relax bounds temporarily only when viewing international vihara (Bodhgaya, India)
    if (activeRegion?.isInternational) {
      map.setMaxBounds(null);
    } else {
      map.setMaxBounds(INDONESIA_BOUNDS);
    }

    // If selection cleared via manual zoom-out, don't snap the camera back
    if (skipNextFlyRef.current) {
      skipNextFlyRef.current = false;
      return;
    }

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
      return;
    }

    if (!activeRegion) {
      isFlyingRef.current = true;
      map.flyTo({
        center: INDONESIA_VIEW.center,
        zoom: getInitialIndonesiaZoom(),
        pitch: INDONESIA_VIEW.pitch,
        bearing: 0,
        duration: 1500,
        essential: true,
      });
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
  }, [activeRegion, activeVihara, mapReady]);

  // Render markers: Regional clusters in All Mode, Individual Vihara pins in City Mode
  useEffect(() => {
    const map = mapInstanceRef.current;
    const maplibregl = window.maplibregl;
    if (!map || !maplibregl || !mapReady) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    if (!activeRegion) {
      // ALL INDONESIA MODE: render glowing regional cluster markers
      regionGroups
        .filter((r) => !r.isInternational)
        .forEach((region) => {
          const el = document.createElement("button");
          el.type = "button";
          el.className = "ml-cluster-pin";
          el.setAttribute(
            "aria-label",
            `${region.label}: ${region.count} vihara`
          );
          el.innerHTML = `
            <span class="ml-pin-ripple"></span>
            <span class="ml-pin-orb">${region.count}</span>
            <span class="ml-pin-tag">${region.label}</span>
          `;
          el.addEventListener("click", (e) => {
            e.stopPropagation();
            selectRegion(region.id);
          });

          const [lat, lon] = region.center;
          const marker = new maplibregl.Marker({ element: el, anchor: "center" })
            .setLngLat([lon, lat])
            .addTo(map);
          markersRef.current.push(marker);
        });
    } else {
      // FOCUSED CITY MODE: render EVERY individual vihara at its real address
      activeRegion.items.forEach((vihara) => {
        const isSelected = vihara.id === selectedViharaId;
        const el = document.createElement("button");
        el.type = "button";
        el.className = `ml-vihara-pin ${isSelected ? "is-selected" : ""}`;
        el.setAttribute("aria-label", vihara.namaVihara);
        el.innerHTML = `
          <span class="ml-pin-ripple"></span>
          <span class="ml-vihara-dot"></span>
          <span class="ml-vihara-label">${vihara.namaVihara}</span>
        `;
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          setSelectedViharaId(vihara.id);
        });

        const [lat, lon] = vihara.coords;
        const marker = new maplibregl.Marker({ element: el, anchor: "bottom" })
          .setLngLat([lon, lat])
          .addTo(map);
        markersRef.current.push(marker);
      });
    }
  }, [activeRegion, regionGroups, selectedViharaId, mapReady]);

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
            Pilih wilayah pada peta atau menu di bawah untuk zoom langsung ke
            peta kota lengkap beserta titik lokasi setiap vihara STDI.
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
      <div className="map-split-layout">
        <div className="maplibre-bleed">
          <div ref={mapContainerRef} className="maplibre-canvas" />
          <div className="maplibre-feather-top" aria-hidden="true" />
          <div className="maplibre-feather-bottom" aria-hidden="true" />
          <div className="maplibre-feather-right" aria-hidden="true" />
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
                {!isAllMode && (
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
                  <strong>{regionGroups.length} wilayah</strong>. Klik titik di
                  peta atau pilih kota pada dropdown untuk melihat peta kota
                  lengkap beserta alamat tiap vihara.
                </p>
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
