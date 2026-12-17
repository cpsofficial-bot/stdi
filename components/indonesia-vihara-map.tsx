"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Globe2,
  HeartHandshake,
  MapPin,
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
  lat: number;
  lon: number;
  cities: string[];
  isInternational?: boolean;
}

const REGIONS: RegionDef[] = [
  {
    id: "sumut",
    label: "Sumatera Utara",
    subtitle: "Medan & Deli Serdang",
    lat: 3.59,
    lon: 98.67,
    cities: ["Medan", "Deli Serdang"],
  },
  {
    id: "riau",
    label: "Riau",
    subtitle: "Pekanbaru",
    lat: 0.51,
    lon: 101.45,
    cities: ["Pekanbaru", "Riau"],
  },
  {
    id: "jambi",
    label: "Jambi",
    subtitle: "Kota Jambi",
    lat: -1.61,
    lon: 103.61,
    cities: ["Jambi"],
  },
  {
    id: "bangka",
    label: "Bangka",
    subtitle: "Pangkalpinang",
    lat: -2.13,
    lon: 106.11,
    cities: ["Bangka"],
  },
  {
    id: "belitung",
    label: "Belitung",
    subtitle: "Tanjungpandan",
    lat: -2.74,
    lon: 107.64,
    cities: ["Belitung"],
  },
  {
    id: "banten",
    label: "Tangerang & Banten",
    subtitle: "Tangerang, Sewan & Sodong",
    lat: -6.12,
    lon: 106.15,
    cities: ["Tangerang", "Sewan", "Sodong"],
  },
  {
    id: "jabodetabek",
    label: "Jakarta, Bogor & Bekasi",
    subtitle: "DKI Jakarta & Sekitarnya",
    lat: -6.32,
    lon: 107.02,
    cities: ["Jakarta", "Bekasi", "Bogor"],
  },
  {
    id: "jabar",
    label: "Bandung & Purwakarta",
    subtitle: "Jawa Barat",
    lat: -6.92,
    lon: 107.82,
    cities: ["Bandung", "Puwakarta", "Purwakarta"],
  },
  {
    id: "jateng",
    label: "Jawa Tengah",
    subtitle: "Temanggung, Magelang, Semarang & Jepara",
    lat: -7.22,
    lon: 110.32,
    cities: ["Temanggung", "Magelang", "Semarang", "Jepara"],
  },
  {
    id: "banyuwangi",
    label: "Jawa Timur",
    subtitle: "Banyuwangi",
    lat: -8.22,
    lon: 114.25,
    cities: ["Banyuwangi"],
  },
  {
    id: "bali",
    label: "Bali",
    subtitle: "Badung, Bali",
    lat: -8.62,
    lon: 115.22,
    cities: ["Bali"],
  },
  {
    id: "lombok",
    label: "Nusa Tenggara Barat",
    subtitle: "Lombok Utara",
    lat: -8.52,
    lon: 116.35,
    cities: ["Lombok"],
  },
  {
    id: "sulut",
    label: "Sulawesi Utara",
    subtitle: "Manado",
    lat: 1.48,
    lon: 124.84,
    cities: ["Manado"],
  },
  {
    id: "papua",
    label: "Papua",
    subtitle: "Sentani, Jayapura",
    lat: -2.56,
    lon: 140.52,
    cities: ["Papua"],
  },
  {
    id: "india",
    label: "Bodhgaya, India",
    subtitle: "Vihara Binaan Internasional",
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

  const [selectedId, setSelectedId] = useState<string | null>("jateng");

  const activeRegion = useMemo(
    () => regionGroups.find((r) => r.id === selectedId) ?? null,
    [regionGroups, selectedId]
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

        {/* Interactive Map Canvas + Floating Detail Pop-up */}
        <div className="map-canvas-grid">
          <div className="map-svg-wrap">
            <svg
              viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
              className="indonesia-svg"
              role="img"
              aria-label="Peta Indonesia menampilkan titik persebaran vihara STDI"
            >
              <defs>
                <radialGradient id="mapGlow" cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#F5B316" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#4B2208" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="islandFill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9A531E" />
                  <stop offset="100%" stopColor="#72360D" />
                </linearGradient>
              </defs>

              <rect width={VIEW_W} height={VIEW_H} fill="url(#mapGlow)" />

              {/* Subtle Equator guide line */}
              <line
                x1={PAD_X}
                y1={project(0, LON_MIN)[1]}
                x2={VIEW_W - PAD_X}
                y2={project(0, LON_MAX)[1]}
                stroke="rgba(247, 195, 72, 0.16)"
                strokeDasharray="5 7"
                strokeWidth="1"
              />

              {/* Indonesian Archipelago */}
              <g className="map-islands">
                {ISLAND_POLYGONS.map((island) => (
                  <path
                    key={island.name}
                    d={toPath(island.coords)}
                    fill="url(#islandFill)"
                    stroke="#F4C15D"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                ))}
              </g>

              {/* Interactive Vihara Cluster Pins */}
              <g className="map-pins">
                {domesticRegions.map((region) => {
                  const isActive = region.id === selectedId;
                  const radius =
                    region.count >= 10 ? 15 : region.count >= 3 ? 12.5 : 10;

                  return (
                    <g
                      key={region.id}
                      transform={`translate(${region.x}, ${region.y})`}
                      className={`map-pin ${isActive ? "is-active" : ""}`}
                      onClick={() => setSelectedId(region.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`${region.label}: ${region.count} vihara`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(region.id);
                        }
                      }}
                    >
                      <circle
                        r={radius + 8}
                        className="map-pin-pulse"
                        fill={isActive ? "#FCD34D" : "#F08C24"}
                      />
                      <circle
                        r={radius}
                        fill={isActive ? "#FCD34D" : "#EF7F1A"}
                        stroke="#FFF9EE"
                        strokeWidth={isActive ? 2.6 : 1.8}
                      />
                      <text
                        y="1"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={isActive ? "#3A1905" : "#FFFDF8"}
                        fontSize={region.count >= 10 ? "10.5" : "9.5"}
                        fontWeight="800"
                      >
                        {region.count}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* Quick-select region pills for effortless mobile & desktop tapping */}
            <div className="map-quick-pills" aria-label="Pilih wilayah">
              {domesticRegions.map((region) => (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setSelectedId(region.id)}
                  className={`map-region-pill ${
                    region.id === selectedId ? "is-active" : ""
                  }`}
                >
                  <span>{region.label}</span>
                  <em>{region.count}</em>
                </button>
              ))}
              {internationalRegions.map((region) => (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setSelectedId(region.id)}
                  className={`map-region-pill is-intl ${
                    region.id === selectedId ? "is-active" : ""
                  }`}
                >
                  <Globe2 size={12} />
                  <span>{region.label}</span>
                  <em>{region.count}</em>
                </button>
              ))}
            </div>
          </div>

          {/* Floating / Side Pop-up Card for Active Region */}
          <aside className="map-popup-card" aria-live="polite">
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
                  <MapPin size={12} /> PILIH TITIK PETA
                </span>
                <h2>Jelajahi persebaran vihara STDI</h2>
                <p>
                  Pilih salah satu titik di peta Indonesia atau tombol wilayah di
                  bawah untuk melihat daftar vihara di daerah tersebut.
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
