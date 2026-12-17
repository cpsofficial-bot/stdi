"use client";

import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Globe2,
  HeartHandshake,
  MapPin,
  RotateCcw,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  BatikKawungPattern,
  ThaiCornerOrnament,
} from "@/components/cultural-ornaments";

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
    | "Sumatera"
    | "Jawa"
    | "Bali & Nusa Tenggara"
    | "Sulawesi & Papua"
    | "Internasional";
  islandNames: string[];
  zoom: number;
  lat: number;
  lon: number;
  cities: string[];
  isInternational?: boolean;
}

const ISLAND_GROUP_ORDER: RegionDef["islandGroup"][] = [
  "Sumatera",
  "Jawa",
  "Bali & Nusa Tenggara",
  "Sulawesi & Papua",
  "Internasional",
];

const REGIONS: RegionDef[] = [
  {
    id: "sumut",
    label: "Sumatera Utara",
    subtitle: "Medan & Deli Serdang",
    islandGroup: "Sumatera",
    islandNames: ["Sumatera"],
    zoom: 2.05,
    lat: 3.59,
    lon: 98.67,
    cities: ["Medan", "Deli Serdang"],
  },
  {
    id: "riau",
    label: "Riau",
    subtitle: "Pekanbaru",
    islandGroup: "Sumatera",
    islandNames: ["Sumatera"],
    zoom: 2.15,
    lat: 0.51,
    lon: 101.45,
    cities: ["Pekanbaru", "Riau"],
  },
  {
    id: "jambi",
    label: "Jambi",
    subtitle: "Kota Jambi",
    islandGroup: "Sumatera",
    islandNames: ["Sumatera"],
    zoom: 2.2,
    lat: -1.61,
    lon: 103.61,
    cities: ["Jambi"],
  },
  {
    id: "bangka",
    label: "Bangka",
    subtitle: "Pangkalpinang",
    islandGroup: "Sumatera",
    islandNames: ["Bangka", "Sumatera"],
    zoom: 2.55,
    lat: -2.13,
    lon: 106.11,
    cities: ["Bangka"],
  },
  {
    id: "belitung",
    label: "Belitung",
    subtitle: "Tanjungpandan",
    islandGroup: "Sumatera",
    islandNames: ["Belitung", "Bangka"],
    zoom: 2.55,
    lat: -2.74,
    lon: 107.64,
    cities: ["Belitung"],
  },
  {
    id: "banten",
    label: "Tangerang & Banten",
    subtitle: "Tangerang, Sewan & Sodong",
    islandGroup: "Jawa",
    islandNames: ["Jawa"],
    zoom: 2.85,
    lat: -6.12,
    lon: 106.15,
    cities: ["Tangerang", "Sewan", "Sodong"],
  },
  {
    id: "jabodetabek",
    label: "Jakarta, Bogor & Bekasi",
    subtitle: "DKI Jakarta & Sekitarnya",
    islandGroup: "Jawa",
    islandNames: ["Jawa"],
    zoom: 2.85,
    lat: -6.32,
    lon: 107.02,
    cities: ["Jakarta", "Bekasi", "Bogor"],
  },
  {
    id: "jabar",
    label: "Bandung & Purwakarta",
    subtitle: "Jawa Barat",
    islandGroup: "Jawa",
    islandNames: ["Jawa"],
    zoom: 2.7,
    lat: -6.92,
    lon: 107.82,
    cities: ["Bandung", "Puwakarta", "Purwakarta"],
  },
  {
    id: "jateng",
    label: "Jawa Tengah",
    subtitle: "Temanggung, Magelang, Semarang & Jepara",
    islandGroup: "Jawa",
    islandNames: ["Jawa"],
    zoom: 2.45,
    lat: -7.22,
    lon: 110.32,
    cities: ["Temanggung", "Magelang", "Semarang", "Jepara"],
  },
  {
    id: "banyuwangi",
    label: "Jawa Timur",
    subtitle: "Banyuwangi",
    islandGroup: "Jawa",
    islandNames: ["Jawa", "Bali"],
    zoom: 2.65,
    lat: -8.22,
    lon: 114.25,
    cities: ["Banyuwangi"],
  },
  {
    id: "bali",
    label: "Bali",
    subtitle: "Badung, Bali",
    islandGroup: "Bali & Nusa Tenggara",
    islandNames: ["Bali"],
    zoom: 2.9,
    lat: -8.62,
    lon: 115.22,
    cities: ["Bali"],
  },
  {
    id: "lombok",
    label: "Nusa Tenggara Barat",
    subtitle: "Lombok Utara",
    islandGroup: "Bali & Nusa Tenggara",
    islandNames: ["Lombok", "Bali"],
    zoom: 2.9,
    lat: -8.52,
    lon: 116.35,
    cities: ["Lombok"],
  },
  {
    id: "sulut",
    label: "Sulawesi Utara",
    subtitle: "Manado",
    islandGroup: "Sulawesi & Papua",
    islandNames: ["Sulawesi"],
    zoom: 2.15,
    lat: 1.48,
    lon: 124.84,
    cities: ["Manado"],
  },
  {
    id: "papua",
    label: "Papua",
    subtitle: "Sentani, Jayapura",
    islandGroup: "Sulawesi & Papua",
    islandNames: ["Papua"],
    zoom: 2.0,
    lat: -2.56,
    lon: 140.52,
    cities: ["Papua"],
  },
  {
    id: "india",
    label: "Bodhgaya, India",
    subtitle: "Vihara Binaan Internasional",
    islandGroup: "Internasional",
    islandNames: [],
    zoom: 1,
    lat: 0,
    lon: 0,
    cities: ["India"],
    isInternational: true,
  },
];

// Equirectangular projection aligned to Indonesia bounding box
const LON_MIN = 94.5;
const LON_MAX = 141.8;
const LAT_MAX = 6.4;
const LAT_MIN = -11.4;
const VIEW_W = 1000;
const VIEW_H = 400;
const PAD_X = 22;
const PAD_Y = 20;

function project(lat: number, lon: number): [number, number] {
  const x =
    PAD_X + ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * (VIEW_W - PAD_X * 2);
  const y =
    PAD_Y + ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * (VIEW_H - PAD_Y * 2);
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function toPath(coords: Array<[number, number]>): string {
  return (
    coords
      .map(([lat, lon], i) => {
        const [x, y] = project(lat, lon);
        return `${i === 0 ? "M" : "L"}${x},${y}`;
      })
      .join(" ") + " Z"
  );
}

// Accurate simplified geographic polygons (lat, lon) for Indonesian archipelago
const ISLAND_POLYGONS: Array<{ name: string; coords: Array<[number, number]> }> =
  [
    {
      name: "Sumatera",
      coords: [
        [5.55, 95.32],
        [5.2, 97.2],
        [3.8, 98.7],
        [2.7, 99.9],
        [1.7, 101.4],
        [0.8, 103.1],
        [-0.8, 103.9],
        [-2.3, 105.0],
        [-3.4, 105.9],
        [-5.8, 105.8],
        [-5.9, 104.5],
        [-4.5, 102.9],
        [-2.8, 101.2],
        [-1.0, 100.3],
        [0.5, 99.1],
        [2.1, 97.8],
        [3.6, 96.4],
        [4.8, 95.4],
      ],
    },
    {
      name: "Bangka",
      coords: [
        [-1.55, 105.75],
        [-1.85, 106.25],
        [-2.95, 106.65],
        [-3.05, 106.15],
        [-2.1, 105.35],
      ],
    },
    {
      name: "Belitung",
      coords: [
        [-2.55, 107.6],
        [-2.65, 108.25],
        [-3.25, 108.15],
        [-3.15, 107.55],
      ],
    },
    {
      name: "Jawa",
      coords: [
        [-5.95, 105.85],
        [-6.05, 106.95],
        [-6.25, 108.3],
        [-6.85, 109.7],
        [-6.55, 110.85],
        [-6.85, 112.6],
        [-7.65, 113.9],
        [-7.85, 114.45],
        [-8.65, 114.35],
        [-8.4, 112.5],
        [-8.15, 110.5],
        [-7.75, 108.4],
        [-7.45, 106.4],
        [-6.85, 105.35],
      ],
    },
    {
      name: "Madura",
      coords: [
        [-6.88, 112.75],
        [-6.9, 114.05],
        [-7.22, 113.95],
        [-7.18, 112.72],
      ],
    },
    {
      name: "Bali",
      coords: [
        [-8.1, 114.5],
        [-8.18, 115.65],
        [-8.82, 115.25],
        [-8.45, 114.55],
      ],
    },
    {
      name: "Lombok",
      coords: [
        [-8.25, 116.05],
        [-8.3, 116.72],
        [-8.9, 116.5],
        [-8.85, 115.95],
      ],
    },
    {
      name: "Sumbawa",
      coords: [
        [-8.35, 116.85],
        [-8.2, 118.95],
        [-8.95, 118.95],
        [-9.05, 116.85],
      ],
    },
    {
      name: "Flores",
      coords: [
        [-8.45, 119.85],
        [-8.15, 122.95],
        [-8.68, 122.85],
        [-8.88, 120.1],
      ],
    },
    {
      name: "Sumba",
      coords: [
        [-9.35, 119.15],
        [-9.65, 120.75],
        [-10.25, 120.4],
        [-9.85, 119.0],
      ],
    },
    {
      name: "Timor",
      coords: [
        [-9.2, 123.5],
        [-8.4, 127.2],
        [-8.95, 127.1],
        [-10.3, 123.6],
      ],
    },
    {
      name: "Kalimantan",
      coords: [
        [1.95, 109.3],
        [4.2, 115.5],
        [4.15, 117.9],
        [2.2, 118.1],
        [0.9, 118.95],
        [-1.3, 116.9],
        [-3.95, 116.15],
        [-3.75, 114.55],
        [-3.15, 111.55],
        [-2.95, 110.15],
        [-0.95, 109.35],
        [0.85, 108.95],
      ],
    },
    {
      name: "Sulawesi",
      coords: [
        [1.55, 125.15],
        [1.05, 124.2],
        [0.45, 121.0],
        [1.25, 120.8],
        [0.85, 120.05],
        [-0.95, 119.75],
        [-2.85, 118.85],
        [-5.55, 119.4],
        [-5.45, 120.45],
        [-3.4, 120.4],
        [-4.75, 122.55],
        [-4.1, 122.95],
        [-1.95, 121.6],
        [-0.75, 123.35],
        [-1.15, 122.45],
        [-0.35, 121.6],
        [0.45, 123.1],
        [0.85, 124.7],
      ],
    },
    {
      name: "Halmahera",
      coords: [
        [2.2, 128.0],
        [1.4, 128.75],
        [0.45, 128.05],
        [-0.75, 128.45],
        [-0.85, 127.8],
        [0.85, 127.45],
      ],
    },
    {
      name: "Seram",
      coords: [
        [-2.85, 128.05],
        [-3.05, 130.75],
        [-3.85, 130.6],
        [-3.45, 128.0],
      ],
    },
    {
      name: "Buru",
      coords: [
        [-3.1, 126.15],
        [-3.25, 127.2],
        [-3.8, 126.95],
        [-3.6, 126.05],
      ],
    },
    {
      name: "Papua",
      coords: [
        [-0.85, 131.2],
        [-0.4, 132.8],
        [-1.55, 134.15],
        [-2.85, 134.55],
        [-2.2, 136.4],
        [-1.95, 138.9],
        [-2.6, 141.0],
        [-9.1, 141.0],
        [-8.3, 138.8],
        [-6.3, 138.2],
        [-4.7, 136.2],
        [-3.7, 133.7],
        [-2.5, 132.4],
        [-1.65, 131.0],
      ],
    },
  ];

export function IndonesiaViharaMap({
  viharaList,
  sanghaCount,
  umatCountLabel = "15.000+",
}: IndonesiaViharaMapProps) {
  const regionGroups = useMemo(() => {
    return REGIONS.map((region) => {
      const items = viharaList.filter((v) =>
        region.cities.some(
          (city) => city.toLowerCase() === v.kota.trim().toLowerCase()
        )
      );
      const [x, y] = region.isInternational
        ? [0, 0]
        : project(region.lat, region.lon);
      return { ...region, items, count: items.length, x, y };
    }).filter((r) => r.count > 0);
  }, [viharaList]);

  const domesticRegions = useMemo(
    () => regionGroups.filter((r) => !r.isInternational),
    [regionGroups]
  );

  const internationalRegions = useMemo(
    () => regionGroups.filter((r) => r.isInternational),
    [regionGroups]
  );

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({
    rx: 20,
    ry: -2,
  });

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

  const groupedDropdown = useMemo(
    () =>
      ISLAND_GROUP_ORDER.map((group) => ({
        group,
        regions: regionGroups.filter((r) => r.islandGroup === group),
      })).filter((g) => g.regions.length > 0),
    [regionGroups]
  );

  const activeIndex = useMemo(
    () => regionGroups.findIndex((r) => r.id === selectedId),
    [regionGroups, selectedId]
  );

  const stepRegion = (delta: number) => {
    if (regionGroups.length === 0) return;
    const base = activeIndex === -1 ? 0 : activeIndex;
    const next = (base + delta + regionGroups.length) % regionGroups.length;
    setSelectedId(regionGroups[next].id);
  };

  const handleMapMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: 20 - ny * 6,
      ry: -2 + nx * 7,
    });
  };

  const handleMapMouseLeave = () => {
    setTilt({ rx: 20, ry: -2 });
  };

  const activeRegion = useMemo(
    () => regionGroups.find((r) => r.id === selectedId) ?? null,
    [regionGroups, selectedId]
  );

  // Smooth camera zoom & pan to active region (full Indonesia when null)
  const cameraTransform = useMemo(() => {
    if (!activeRegion || activeRegion.isInternational) {
      return { zoom: 1, tx: 0, ty: 0 };
    }
    const z = activeRegion.zoom;
    const rawTx = VIEW_W / 2 - activeRegion.x * z;
    const rawTy = VIEW_H / 2 - activeRegion.y * z;
    // Clamp gently so the map stays nicely framed inside the viewport
    const minTx = VIEW_W - VIEW_W * z - 40;
    const maxTx = 40;
    const minTy = VIEW_H - VIEW_H * z - 30;
    const maxTy = 30;
    return {
      zoom: z,
      tx: Math.max(minTx, Math.min(maxTx, rawTx)),
      ty: Math.max(minTy, Math.min(maxTy, rawTy)),
    };
  }, [activeRegion]);

  const pinScale = 1 / Math.sqrt(cameraTransform.zoom);
  const isAllMode = !activeRegion;

  const islandPaths = useMemo(
    () =>
      ISLAND_POLYGONS.map((island) => ({
        name: island.name,
        d: toPath(island.coords),
      })),
    []
  );

  return (
    <section className="map-hero-section wrap" aria-label="Peta persebaran vihara STDI">
      <div className="map-stage">
        <BatikKawungPattern
          id="batik-map-stage"
          color="#F7C348"
          opacity={0.095}
        />
        <ThaiCornerOrnament position="top-right" color="#F7C348" size={145} />
        <ThaiCornerOrnament position="bottom-left" color="#F7C348" size={130} />

        {/* Header Row inside Map Highlight */}
        <div className="map-stage-header">
          <div>
            <span className="map-eyebrow">
              <Sparkles size={13} /> PETA PERSEBARAN STDI · NUSANTARA
            </span>
            <h1>
              Jejaring Dhamma <em>dari Sumatera hingga Papua.</em>
            </h1>
            <p>
              Klik titik lokasi pada peta Indonesia untuk melihat persebaran
              vihara &amp; cetiya binaan Saṅgha Theravāda Dhammayut Indonesia.
            </p>
          </div>

          {/* Floating Summary Counters (Vihara, Sangha, Umat) */}
          <div className="map-summary-cards" role="region" aria-label="Ringkasan statistik STDI">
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

        {/* Interactive Semi-3D Map Canvas + Floating Detail Pop-up */}
        <div className="map-canvas-grid">
          <div
            className="map-svg-wrap"
            onMouseMove={handleMapMouseMove}
            onMouseLeave={handleMapMouseLeave}
          >
            <div className="map-3d-viewport">
              <div
                className="map-3d-plane"
                style={{
                  transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
                }}
              >
                <svg
                  viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
                  className="indonesia-svg"
                  role="img"
                  aria-label="Peta semi-3D Indonesia menampilkan titik persebaran vihara STDI"
                >
                  <defs>
                    <radialGradient id="mapGlow" cx="50%" cy="48%" r="58%">
                      <stop offset="0%" stopColor="#F5B316" stopOpacity="0.2" />
                      <stop offset="65%" stopColor="#A64B12" stopOpacity="0.06" />
                      <stop offset="100%" stopColor="#3C1A06" stopOpacity="0" />
                    </radialGradient>

                    <linearGradient
                      id="islandTopGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#C97324" />
                      <stop offset="48%" stopColor="#9A4A14" />
                      <stop offset="100%" stopColor="#6D2F09" />
                    </linearGradient>

                    <linearGradient
                      id="islandEdgeGrad"
                      x1="0%"
                      y1="0%"
                      x2="0%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#4A1E05" />
                      <stop offset="100%" stopColor="#260E02" />
                    </linearGradient>

                    <radialGradient id="pinOrbDefault" cx="35%" cy="28%" r="70%">
                      <stop offset="0%" stopColor="#FFE79E" />
                      <stop offset="45%" stopColor="#F5931E" />
                      <stop offset="100%" stopColor="#C44D08" />
                    </radialGradient>

                    <radialGradient id="pinOrbActive" cx="35%" cy="28%" r="70%">
                      <stop offset="0%" stopColor="#FFFDF2" />
                      <stop offset="45%" stopColor="#FCD34D" />
                      <stop offset="100%" stopColor="#E67712" />
                    </radialGradient>

                    <filter
                      id="islandSoftShadow"
                      x="-12%"
                      y="-12%"
                      width="124%"
                      height="135%"
                    >
                      <feGaussianBlur in="SourceAlpha" stdDeviation="6.5" />
                      <feOffset dx="0" dy="14" result="offsetblur" />
                      <feComponentTransfer>
                        <feFuncA type="linear" slope="0.48" />
                      </feComponentTransfer>
                      <feMerge>
                        <feMergeNode />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>

                    <filter
                      id="pinSoftGlow"
                      x="-50%"
                      y="-50%"
                      width="200%"
                      height="200%"
                    >
                      <feGaussianBlur stdDeviation="3.5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <rect width={VIEW_W} height={VIEW_H} fill="url(#mapGlow)" />

                  {/* Animated Camera Group: Smooth Zoom & Pan */}
                  <g
                    className="map-camera"
                    style={{
                      transform: `translate(${cameraTransform.tx.toFixed(1)}px, ${cameraTransform.ty.toFixed(1)}px) scale(${cameraTransform.zoom})`,
                    }}
                  >
                    {/* Subtle topographic ocean grid */}
                    <line
                      x1={PAD_X}
                      y1={project(0, LON_MIN)[1]}
                      x2={VIEW_W - PAD_X}
                      y2={project(0, LON_MAX)[1]}
                      stroke="rgba(252, 211, 77, 0.16)"
                      strokeDasharray="6 8"
                      strokeWidth="1"
                    />

                    {/* Layer 1: Soft ambient ocean shadow */}
                    <g
                      transform="translate(0, 12)"
                      opacity="0.45"
                      filter="url(#islandSoftShadow)"
                    >
                      {islandPaths.map((island) => {
                        const isHighlighted =
                          isAllMode ||
                          Boolean(
                            activeRegion?.islandNames.includes(island.name)
                          );
                        return (
                          <path
                            key={`shadow-${island.name}`}
                            d={island.d}
                            fill="#1D0A01"
                            className="map-island-layer"
                            style={{ opacity: isHighlighted ? 1 : 0.22 }}
                          />
                        );
                      })}
                    </g>

                    {/* Layer 2: 3D Extruded Island Thickness (bottom & mid bevels) */}
                    <g transform="translate(0, 8)">
                      {islandPaths.map((island) => {
                        const isHighlighted =
                          isAllMode ||
                          Boolean(
                            activeRegion?.islandNames.includes(island.name)
                          );
                        return (
                          <path
                            key={`extrude-deep-${island.name}`}
                            d={island.d}
                            fill="#2A1002"
                            stroke="#2A1002"
                            strokeWidth="1.5"
                            strokeLinejoin="round"
                            className="map-island-layer"
                            style={{ opacity: isHighlighted ? 1 : 0.28 }}
                          />
                        );
                      })}
                    </g>
                    <g transform="translate(0, 4.5)">
                      {islandPaths.map((island) => {
                        const isHighlighted =
                          isAllMode ||
                          Boolean(
                            activeRegion?.islandNames.includes(island.name)
                          );
                        return (
                          <path
                            key={`extrude-mid-${island.name}`}
                            d={island.d}
                            fill="url(#islandEdgeGrad)"
                            stroke="#572608"
                            strokeOpacity="0.6"
                            strokeWidth="1"
                            strokeLinejoin="round"
                            className="map-island-layer"
                            style={{ opacity: isHighlighted ? 1 : 0.28 }}
                          />
                        );
                      })}
                    </g>

                    {/* Layer 3: Raised Illuminated Top Surface */}
                    <g className="map-islands">
                      {islandPaths.map((island) => {
                        const isHighlighted =
                          isAllMode ||
                          Boolean(
                            activeRegion?.islandNames.includes(island.name)
                          );
                        const isFocusedIsland =
                          !isAllMode &&
                          Boolean(
                            activeRegion?.islandNames.includes(island.name)
                          );
                        return (
                          <path
                            key={`top-${island.name}`}
                            d={island.d}
                            fill="url(#islandTopGrad)"
                            stroke={isFocusedIsland ? "#FFF3C4" : "#FDE08D"}
                            strokeOpacity={isFocusedIsland ? 0.92 : 0.58}
                            strokeWidth={isFocusedIsland ? 1.6 : 1.2}
                            strokeLinejoin="round"
                            className="map-island-layer"
                            style={{ opacity: isHighlighted ? 1 : 0.26 }}
                          />
                        );
                      })}
                    </g>

                    {/* Focused Area Spotlight Ring on Island Surface */}
                    {activeRegion && !activeRegion.isInternational && (
                      <g
                        transform={`translate(${activeRegion.x}, ${activeRegion.y})`}
                        className="map-spotlight"
                        style={{ pointerEvents: "none" }}
                      >
                        <ellipse
                          cx="0"
                          cy="2"
                          rx={42 * pinScale}
                          ry={24 * pinScale}
                          fill="rgba(252, 211, 77, 0.22)"
                          stroke="#FDE08D"
                          strokeWidth={1.4 * pinScale}
                          strokeDasharray={`${4 * pinScale} ${4 * pinScale}`}
                        />
                      </g>
                    )}

                    {/* Layer 4: Semi-3D Floating Vihara Pins */}
                    <g className="map-pins">
                      {domesticRegions.map((region, idx) => {
                        const isActive = region.id === selectedId;
                        const isDimmed = !isAllMode && !isActive;
                        const radius =
                          region.count >= 10
                            ? 15
                            : region.count >= 3
                            ? 12.5
                            : 10.5;
                        const floatDelay = `${(idx % 6) * 0.45}s`;

                        return (
                          <g
                            key={region.id}
                            transform={`translate(${region.x}, ${region.y}) scale(${pinScale.toFixed(3)})`}
                            className={`map-pin ${isActive ? "is-active" : ""} ${
                              isDimmed ? "is-dimmed" : ""
                            }`}
                            onClick={() =>
                              setSelectedId(isActive ? null : region.id)
                            }
                            role="button"
                            tabIndex={0}
                            aria-label={`${region.label}: ${region.count} vihara`}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setSelectedId(isActive ? null : region.id);
                              }
                            }}
                          >
                            {/* Soft ripple ring on island surface */}
                            {!isDimmed && (
                              <ellipse
                                cx="0"
                                cy="3"
                                rx={radius + 6}
                                ry={(radius + 6) * 0.55}
                                className="map-pin-pulse"
                                style={{ animationDelay: floatDelay }}
                                fill={isActive ? "#FCD34D" : "#F59E0B"}
                              />
                            )}
                            {/* Soft ground shadow beneath floating pin */}
                            <ellipse
                              cx="0"
                              cy="4"
                              rx={radius * 0.72}
                              ry={radius * 0.36}
                              fill="rgba(26, 10, 2, 0.52)"
                            />

                            {/* Floating 3D Pin Head + Stem */}
                            <g
                              className="map-pin-float"
                              style={{ animationDelay: floatDelay }}
                            >
                              <line
                                x1="0"
                                y1="3"
                                x2="0"
                                y2={isActive ? -16 : -10}
                                stroke={isActive ? "#FFF7D6" : "#FCD34D"}
                                strokeWidth={isActive ? 2.2 : 1.6}
                                strokeLinecap="round"
                              />
                              <g
                                transform={`translate(0, ${
                                  isActive ? -18 : -11
                                })`}
                                filter={
                                  isActive ? "url(#pinSoftGlow)" : undefined
                                }
                              >
                                <circle
                                  r={radius}
                                  fill={
                                    isActive
                                      ? "url(#pinOrbActive)"
                                      : "url(#pinOrbDefault)"
                                  }
                                  stroke="#FFFBF0"
                                  strokeWidth={isActive ? 2.4 : 1.6}
                                />
                                <text
                                  y="0.5"
                                  textAnchor="middle"
                                  dominantBaseline="central"
                                  fill={isActive ? "#3A1905" : "#FFFDF8"}
                                  fontSize={
                                    region.count >= 10 ? "10.5" : "9.5"
                                  }
                                  fontWeight="800"
                                >
                                  {region.count}
                                </text>
                              </g>
                            </g>

                            {/* Floating City Label when focused */}
                            {isActive && (
                              <g transform={`translate(0, ${-radius - 32})`}>
                                <rect
                                  x="-68"
                                  y="-12"
                                  width="136"
                                  height="22"
                                  rx="11"
                                  fill="rgba(43, 18, 4, 0.9)"
                                  stroke="#FCD34D"
                                  strokeWidth="1"
                                />
                                <text
                                  y="0"
                                  textAnchor="middle"
                                  dominantBaseline="central"
                                  fill="#FFF9EE"
                                  fontSize="9.5"
                                  fontWeight="700"
                                >
                                  {region.label}
                                </text>
                              </g>
                            )}
                          </g>
                        );
                      })}
                    </g>
                  </g>
                </svg>
              </div>
            </div>

            {/* Structured Region Selector Bar (Grouped Dropdown + Prev/Next) */}
            <div className="map-selector-bar">
              <div className="map-selector-label">
                <MapPin size={14} />
                <span>Wilayah Persebaran</span>
              </div>

              <div className="map-selector-controls">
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
                      className="map-dropdown-menu"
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
                          onClick={() => {
                            setSelectedId(null);
                            setDropdownOpen(false);
                          }}
                        >
                          <span className="map-dropdown-opt-text">
                            <strong>Semua Wilayah (Tampilan Penuh)</strong>
                            <small>Nyalakan seluruh peta Indonesia</small>
                          </span>
                          <span className="map-dropdown-opt-count">
                            {viharaList.length}
                          </span>
                        </button>
                      </div>

                      {groupedDropdown.map(({ group, regions }) => (
                        <div key={group} className="map-dropdown-group">
                          <div className="map-dropdown-group-title">
                            {group}
                          </div>
                          {regions.map((region) => {
                            const isSelected = region.id === selectedId;
                            return (
                              <button
                                key={region.id}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                className={`map-dropdown-option ${
                                  isSelected ? "is-selected" : ""
                                }`}
                                onClick={() => {
                                  setSelectedId(region.id);
                                  setDropdownOpen(false);
                                }}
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

                <div className="map-step-buttons" aria-label="Navigasi wilayah">
                  {!isAllMode && (
                    <button
                      type="button"
                      className="map-step-btn"
                      aria-label="Tampilkan semua wilayah"
                      title="Semua wilayah"
                      onClick={() => setSelectedId(null)}
                    >
                      <RotateCcw size={15} />
                    </button>
                  )}
                  <button
                    type="button"
                    className="map-step-btn"
                    aria-label="Wilayah sebelumnya"
                    onClick={() => stepRegion(-1)}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className="map-step-btn"
                    aria-label="Wilayah berikutnya"
                    onClick={() => stepRegion(1)}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Floating / Side Pop-up Card for Active Region */}
          <aside
            key={activeRegion?.id ?? "empty"}
            className="map-popup-card"
            aria-live="polite"
          >
            {activeRegion ? (
              <>
                <div className="map-popup-top">
                  <div>
                    <span className="map-popup-badge">
                      <MapPin size={12} /> {activeRegion.count} VIHARA TERDAFTAR
                    </span>
                    <h2>{activeRegion.label}</h2>
                    <p>{activeRegion.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    className="map-popup-close"
                    aria-label="Tutup detail wilayah"
                    onClick={() => setSelectedId(null)}
                  >
                    <X size={16} />
                  </button>
                </div>

                <ul className="map-popup-list">
                  {activeRegion.items.slice(0, 6).map((v) => (
                    <li key={v.id}>
                      <strong>{v.namaVihara}</strong>
                      <span>
                        {v.kepalaVihara ? v.kepalaVihara : v.kota}
                      </span>
                    </li>
                  ))}
                  {activeRegion.items.length > 6 && (
                    <li className="map-popup-more">
                      +{activeRegion.items.length - 6} vihara lainnya di wilayah
                      ini
                    </li>
                  )}
                </ul>

                <Link href="/vihara" className="button-light map-popup-cta">
                  Buka Direktori Vihara <ArrowRight size={15} />
                </Link>
              </>
            ) : (
              <div className="map-popup-empty">
                <span className="map-popup-badge">
                  <Sparkles size={12} /> SEMUA WILAYAH AKTIF
                </span>
                <h2>Persebaran Nasional STDI</h2>
                <p>
                  Seluruh peta Indonesia sedang menyala menampilkan{" "}
                  <strong>{viharaList.length} vihara &amp; cetiya</strong> di{" "}
                  <strong>{regionGroups.length} wilayah</strong>. Pilih salah
                  satu titik di peta atau wilayah pada dropdown untuk{" "}
                  <em>zoom-in</em> dan melihat detail lokasinya.
                </p>
                <Link href="/vihara" className="button-light map-popup-cta">
                  Lihat Semua {viharaList.length} Vihara <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
