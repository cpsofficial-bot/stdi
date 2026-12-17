"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Building2,
  ChevronDown,
  MapPin,
  MessageCircle,
  RotateCcw,
  Search,
  Sparkles,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { viharaList } from "@/lib/vihara-data";

const ITEMS_PER_PAGE = 12;

interface DropdownOption {
  value: string;
  label: string;
  count: number;
}

interface SearchableDropdownProps {
  label: string;
  placeholder: string;
  allLabel: string;
  totalCount: number;
  options: DropdownOption[];
  value: string;
  onChange: (nextValue: string) => void;
}

function SearchableDropdown({
  label,
  placeholder,
  allLabel,
  totalCount,
  options,
  value,
  onChange,
}: SearchableDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) ?? null,
    [options, value]
  );

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((opt) => opt.label.toLowerCase().includes(q));
  }, [options, query]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const inputDisplayValue = isOpen
    ? query
    : selectedOption
    ? selectedOption.label
    : "";

  return (
    <div ref={containerRef} style={{ position: "relative", flex: "1 1 260px" }}>
      <label
        style={{
          display: "block",
          fontSize: "0.75rem",
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "#64748b",
          marginBottom: "0.45rem",
        }}
      >
        {label}
      </label>

      <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
        <input
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-label={label}
          value={inputDisplayValue}
          placeholder={placeholder}
          onFocus={() => {
            setIsOpen(true);
            setQuery("");
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          style={{
            width: "100%",
            padding: "0.68rem 4.25rem 0.68rem 0.95rem",
            borderRadius: "12px",
            border: isOpen ? "1px solid #5a2d0c" : "1px solid #cbd5e1",
            backgroundColor: "#f8fafc",
            color: "#0f172a",
            fontSize: "0.9rem",
            fontWeight: value !== "Semua" && !isOpen ? 600 : 400,
            outline: "none",
            boxShadow: isOpen ? "0 0 0 3px rgba(90, 45, 12, 0.1)" : "none",
          }}
        />

        {value !== "Semua" && (
          <button
            type="button"
            aria-label={`Hapus filter ${label}`}
            onClick={(e) => {
              e.stopPropagation();
              onChange("Semua");
              setQuery("");
            }}
            style={{
              position: "absolute",
              right: "2.1rem",
              width: "1.45rem",
              height: "1.45rem",
              borderRadius: "9999px",
              border: "none",
              background: "#e2e8f0",
              color: "#334155",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <X size={12} />
          </button>
        )}

        <button
          type="button"
          aria-label={`Buka daftar ${label}`}
          onClick={() => {
            setIsOpen((prev) => {
              const next = !prev;
              if (next) setQuery("");
              return next;
            });
          }}
          style={{
            position: "absolute",
            right: "0.55rem",
            width: "1.5rem",
            height: "1.5rem",
            border: "none",
            background: "transparent",
            color: "#64748b",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <ChevronDown
            size={16}
            style={{
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 150ms ease",
            }}
          />
        </button>
      </div>

      {isOpen && (
        <div
          role="listbox"
          style={{
            position: "absolute",
            top: "calc(100% + 0.35rem)",
            left: 0,
            right: 0,
            maxHeight: "260px",
            overflowY: "auto",
            borderRadius: "14px",
            border: "1px solid #cbd5e1",
            backgroundColor: "#ffffff",
            boxShadow: "0 16px 36px rgba(15, 23, 42, 0.14)",
            zIndex: 30,
            padding: "0.35rem",
          }}
        >
          <button
            type="button"
            role="option"
            aria-selected={value === "Semua"}
            onClick={() => {
              onChange("Semua");
              setQuery("");
              setIsOpen(false);
            }}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0.55rem 0.75rem",
              borderRadius: "10px",
              border: "none",
              backgroundColor: value === "Semua" ? "#fff1d6" : "transparent",
              color: value === "Semua" ? "#5a2d0c" : "#0f172a",
              fontWeight: value === "Semua" ? 700 : 500,
              fontSize: "0.86rem",
              textAlign: "left",
              cursor: "pointer",
            }}
          >
            <span>{allLabel}</span>
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                padding: "0.1rem 0.45rem",
                borderRadius: "9999px",
                backgroundColor: "#f1f5f9",
                color: "#475569",
              }}
            >
              {totalCount}
            </span>
          </button>

          {filteredOptions.length === 0 ? (
            <div
              style={{
                padding: "0.85rem",
                fontSize: "0.84rem",
                color: "#64748b",
                textAlign: "center",
              }}
            >
              Tidak ada pilihan cocok untuk &ldquo;{query}&rdquo;
            </div>
          ) : (
            filteredOptions.map((opt) => {
              const isSelected = value === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(opt.value);
                    setQuery("");
                    setIsOpen(false);
                  }}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.5rem",
                    padding: "0.55rem 0.75rem",
                    borderRadius: "10px",
                    border: "none",
                    backgroundColor: isSelected ? "#fff1d6" : "transparent",
                    color: isSelected ? "#5a2d0c" : "#1e293b",
                    fontWeight: isSelected ? 700 : 500,
                    fontSize: "0.86rem",
                    textAlign: "left",
                    cursor: "pointer",
                  }}
                >
                  <span>{opt.label}</span>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      padding: "0.1rem 0.45rem",
                      borderRadius: "9999px",
                      backgroundColor: isSelected ? "#5a2d0c" : "#f1f5f9",
                      color: isSelected ? "#ffffff" : "#475569",
                      flexShrink: 0,
                    }}
                  >
                    {opt.count}
                  </span>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

function parseWhatsAppContacts(
  rawWa: string | null
): Array<{ label: string; href: string | null }> {
  if (!rawWa) return [];
  return rawWa
    .split(/\s*[\/&]\s*/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const digits = part.replace(/\D/g, "");
      if (!digits) return { label: part, href: null };
      const normalized = digits.startsWith("62")
        ? digits
        : digits.startsWith("0")
        ? `62${digits.slice(1)}`
        : `62${digits}`;
      const label =
        part.startsWith("0") || part.startsWith("+") || part.startsWith("62")
          ? part
          : `0${part}`;
      return { label, href: `https://wa.me/${normalized}` };
    });
}

function capitalizeWords(str: string) {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function ViharaPage() {
  const [selectedKota, setSelectedKota] = useState<string>("Semua");
  const [selectedKepala, setSelectedKepala] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const directoryTopRef = useRef<HTMLElement | null>(null);

  const kotaOptions = useMemo<DropdownOption[]>(() => {
    const counts = new Map<string, number>();
    for (const item of viharaList) {
      counts.set(item.kota, (counts.get(item.kota) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([kota, count]) => ({ value: kota, label: kota, count }));
  }, []);

  const kepalaOptions = useMemo<DropdownOption[]>(() => {
    const counts = new Map<string, number>();
    let missingCount = 0;

    for (const item of viharaList) {
      if (item.kepalaVihara) {
        counts.set(
          item.kepalaVihara,
          (counts.get(item.kepalaVihara) ?? 0) + 1
        );
      } else {
        missingCount += 1;
      }
    }

    const list: DropdownOption[] = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([kepala, count]) => ({ value: kepala, label: kepala, count }));

    if (missingCount > 0) {
      list.push({
        value: "Tanpa Kepala Vihara",
        label: "Belum Tercatat",
        count: missingCount,
      });
    }

    return list;
  }, []);

  const filteredVihara = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return viharaList.filter((item) => {
      const matchesKota = selectedKota === "Semua" || item.kota === selectedKota;
      const matchesKepala =
        selectedKepala === "Semua" ||
        (selectedKepala === "Tanpa Kepala Vihara"
          ? !item.kepalaVihara
          : item.kepalaVihara === selectedKepala);

      const matchesSearch =
        !q ||
        item.namaVihara.toLowerCase().includes(q) ||
        item.alamat.toLowerCase().includes(q) ||
        item.kota.toLowerCase().includes(q) ||
        (item.kepalaVihara && item.kepalaVihara.toLowerCase().includes(q)) ||
        (item.smb && item.smb.toLowerCase().includes(q)) ||
        (item.pengurus && item.pengurus.toLowerCase().includes(q));

      return matchesKota && matchesKepala && matchesSearch;
    });
  }, [selectedKota, selectedKepala, searchQuery]);

  const totalFiltered = filteredVihara.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedVihara = useMemo(
    () => filteredVihara.slice(startIndex, startIndex + ITEMS_PER_PAGE),
    [filteredVihara, startIndex]
  );

  const handleKotaChange = (nextKota: string) => {
    setSelectedKota(nextKota);
    setCurrentPage(1);
  };

  const handleKepalaChange = (nextKepala: string) => {
    setSelectedKepala(nextKepala);
    setCurrentPage(1);
  };

  const handleSearchChange = (nextQuery: string) => {
    setSearchQuery(nextQuery);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    directoryTopRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const hasActiveFilters =
    selectedKota !== "Semua" ||
    selectedKepala !== "Semua" ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedKota("Semua");
    setSelectedKepala("Semua");
    setSearchQuery("");
    setCurrentPage(1);
  };

  return (
    <main className="subpage">
      <SiteHeader />

      {/* Editorial Header */}
      <section className="subpage-hero wrap">
        <div className="section-index">
          JEJARING VIHARA <span>/</span> NAUNGAN STDI 2026
        </div>
        <h1>
          Ruang berlatih &amp; bertumbuh
          <br />
          <em>di berbagai daerah.</em>
        </h1>
        <p>
          Daftar Vihara, Cetiya, Wisma, dan Pusat Meditasi di bawah naungan
          Sangha Theravada Dhammayut Indonesia (STDI) lengkap dengan wilayah
          kota serta Kepala Vihara.
        </p>

        {/* Summary Metrics Strip */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "0.85rem",
            marginTop: "1.75rem",
          }}
        >
          <div
            style={{
              padding: "1rem 1.2rem",
              borderRadius: "14px",
              border: "1px solid rgba(90, 45, 12, 0.14)",
              background: "rgba(255, 255, 255, 0.85)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.45rem",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#475569",
              }}
            >
              <Building2 size={14} />
              <span>Total Vihara Terdaftar</span>
            </div>
            <div
              style={{
                fontSize: "1.65rem",
                fontWeight: 700,
                color: "#5a2d0c",
                marginTop: "0.25rem",
              }}
            >
              {viharaList.length}
            </div>
          </div>

          <div
            style={{
              padding: "1rem 1.2rem",
              borderRadius: "14px",
              border: "1px solid rgba(90, 45, 12, 0.14)",
              background: "rgba(255, 255, 255, 0.85)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.45rem",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#475569",
              }}
            >
              <MapPin size={14} />
              <span>Wilayah / Kota</span>
            </div>
            <div
              style={{
                fontSize: "1.65rem",
                fontWeight: 700,
                color: "#5a2d0c",
                marginTop: "0.25rem",
              }}
            >
              {kotaOptions.length}
            </div>
          </div>

          <div
            style={{
              padding: "1rem 1.2rem",
              borderRadius: "14px",
              border: "1px solid rgba(90, 45, 12, 0.14)",
              background: "rgba(255, 255, 255, 0.85)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.45rem",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#475569",
              }}
            >
              <UserCheck size={14} />
              <span>Kepala Vihara</span>
            </div>
            <div
              style={{
                fontSize: "1.65rem",
                fontWeight: 700,
                color: "#5a2d0c",
                marginTop: "0.25rem",
              }}
            >
              {
                kepalaOptions.filter((o) => o.value !== "Tanpa Kepala Vihara")
                  .length
              }
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Directory Section */}
      <section
        ref={directoryTopRef}
        className="wrap"
        style={{ paddingTop: "1.5rem", paddingBottom: "4.5rem" }}
      >
        <div
          style={{
            padding: "1.5rem",
            borderRadius: "20px",
            border: "1px solid rgba(15, 23, 42, 0.08)",
            background: "#ffffff",
            boxShadow: "0 10px 30px rgba(90, 45, 12, 0.05)",
            marginBottom: "2.25rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.2rem",
          }}
        >
          {/* Row 1: Searchable Dropdowns for Kota & Kepala Vihara */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
              alignItems: "flex-end",
            }}
          >
            <SearchableDropdown
              label="Filter Wilayah (Kota)"
              placeholder="Ketik atau pilih kota (cth: Jakarta, Tangerang, Temanggung)..."
              allLabel="Semua Kota"
              totalCount={viharaList.length}
              options={kotaOptions}
              value={selectedKota}
              onChange={handleKotaChange}
            />

            <SearchableDropdown
              label="Filter Kepala Vihara"
              placeholder="Ketik atau pilih nama Bhikkhu / Kepala Vihara..."
              allLabel="Semua Kepala Vihara"
              totalCount={viharaList.length}
              options={kepalaOptions}
              value={selectedKepala}
              onChange={handleKepalaChange}
            />
          </div>

          {/* Row 2: Keyword Search + Count + Reset */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
              paddingTop: "0.25rem",
            }}
          >
            <div
              style={{
                position: "relative",
                flex: "1 1 280px",
                maxWidth: "460px",
              }}
            >
              <Search
                size={16}
                style={{
                  position: "absolute",
                  left: "0.9rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#64748b",
                  pointerEvents: "none",
                }}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Cari nama vihara, alamat, SMB, atau pengurus..."
                aria-label="Cari vihara"
                style={{
                  width: "100%",
                  padding: "0.62rem 0.9rem 0.62rem 2.45rem",
                  borderRadius: "9999px",
                  border: "1px solid #cbd5e1",
                  fontSize: "0.88rem",
                  color: "#0f172a",
                  background: "#f8fafc",
                  outline: "none",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  fontSize: "0.875rem",
                  color: "#475569",
                  fontWeight: 500,
                }}
              >
                Menampilkan{" "}
                <strong style={{ color: "#5a2d0c" }}>
                  {totalFiltered === 0
                    ? 0
                    : `${startIndex + 1}–${Math.min(
                        startIndex + ITEMS_PER_PAGE,
                        totalFiltered
                      )}`}
                </strong>{" "}
                dari{" "}
                <strong style={{ color: "#5a2d0c" }}>{totalFiltered}</strong>{" "}
                vihara
                {totalPages > 1 && ` · Hal. ${safePage}/${totalPages}`}
              </span>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    padding: "0.45rem 0.9rem",
                    borderRadius: "9999px",
                    border: "1px solid #cbd5e1",
                    background: "#ffffff",
                    color: "#0f172a",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  <RotateCcw size={13} />
                  <span>Reset Filter</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        {paginatedVihara.length === 0 ? (
          <div
            style={{
              padding: "3.5rem 1.5rem",
              textAlign: "center",
              borderRadius: "20px",
              border: "1px dashed #cbd5e1",
              background: "#ffffff",
            }}
          >
            <p
              style={{
                margin: "0 0 0.5rem",
                fontSize: "1.05rem",
                fontWeight: 600,
                color: "#0f172a",
              }}
            >
              Tidak ada vihara yang cocok dengan filter saat ini.
            </p>
            <p
              style={{
                margin: "0 0 1.25rem",
                fontSize: "0.9rem",
                color: "#64748b",
              }}
            >
              Coba pilih kota atau kepala vihara lain, atau reset semua filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              style={{
                padding: "0.6rem 1.25rem",
                borderRadius: "9999px",
                border: "1px solid #5a2d0c",
                background: "#5a2d0c",
                color: "#ffffff",
                fontWeight: 600,
                fontSize: "0.88rem",
                cursor: "pointer",
              }}
            >
              Tampilkan Semua Vihara
            </button>
          </div>
        ) : (
          <>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                gap: "1.35rem",
              }}
            >
              {paginatedVihara.map((vihara, index) => {
                const waContacts = parseWhatsAppContacts(vihara.noWa);
                const overallNumber = startIndex + index + 1;

                return (
                  <article
                    key={vihara.id}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: "1rem",
                      padding: "1.45rem",
                      borderRadius: "18px",
                      border: "1px solid rgba(15, 23, 42, 0.08)",
                      background: "#ffffff",
                      boxShadow: "0 6px 20px rgba(15, 23, 42, 0.035)",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "0.5rem",
                          marginBottom: "0.75rem",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            letterSpacing: "0.08em",
                            color: "#64748b",
                          }}
                        >
                          #{String(overallNumber).padStart(2, "0")} · NO.{" "}
                          {vihara.no}
                        </span>

                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.3rem",
                            padding: "0.25rem 0.7rem",
                            borderRadius: "9999px",
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            backgroundColor: "#fff1d6",
                            color: "#5a2d0c",
                          }}
                        >
                          <MapPin size={12} />
                          {vihara.kota}
                        </span>
                      </div>

                      <h2
                        style={{
                          margin: "0 0 0.5rem",
                          fontSize: "1.2rem",
                          lineHeight: 1.3,
                          color: "#0f172a",
                        }}
                      >
                        {capitalizeWords(vihara.namaVihara)}
                      </h2>

                      {vihara.smb && (
                        <div
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.35rem",
                            padding: "0.25rem 0.65rem",
                            borderRadius: "8px",
                            fontSize: "0.74rem",
                            fontWeight: 600,
                            backgroundColor: "#fef9ec",
                            color: "#92400e",
                            border: "1px solid #fde68a",
                            marginBottom: "0.75rem",
                          }}
                        >
                          <Sparkles size={12} />
                          <span>{vihara.smb}</span>
                        </div>
                      )}

                      <p
                        style={{
                          margin: 0,
                          fontSize: "0.88rem",
                          lineHeight: 1.55,
                          color: "#475569",
                        }}
                      >
                        {vihara.alamat}
                      </p>
                    </div>

                    <div
                      style={{
                        paddingTop: "0.95rem",
                        borderTop: "1px solid rgba(15, 23, 42, 0.07)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.55rem",
                        fontSize: "0.84rem",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          justifyContent: "space-between",
                          gap: "0.75rem",
                        }}
                      >
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.35rem",
                            color: "#64748b",
                            flexShrink: 0,
                          }}
                        >
                          <UserCheck size={14} />
                          <span>Kepala Vihara</span>
                        </span>
                        <strong
                          style={{
                            color: vihara.kepalaVihara ? "#0f172a" : "#94a3b8",
                            fontWeight: vihara.kepalaVihara ? 600 : 400,
                            textAlign: "right",
                          }}
                        >
                          {vihara.kepalaVihara ?? "—"}
                        </strong>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          justifyContent: "space-between",
                          gap: "0.75rem",
                        }}
                      >
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.35rem",
                            color: "#64748b",
                            flexShrink: 0,
                          }}
                        >
                          <Users size={14} />
                          <span>Pengurus</span>
                        </span>
                        <span
                          style={{
                            color: vihara.pengurus ? "#334155" : "#94a3b8",
                            textAlign: "right",
                          }}
                        >
                          {vihara.pengurus ?? "—"}
                        </span>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "0.75rem",
                        }}
                      >
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.35rem",
                            color: "#64748b",
                            flexShrink: 0,
                          }}
                        >
                          <MessageCircle size={14} />
                          <span>No. WA</span>
                        </span>
                        {waContacts.length > 0 ? (
                          <div
                            style={{
                              display: "flex",
                              flexWrap: "wrap",
                              justifyContent: "flex-end",
                              gap: "0.35rem 0.65rem",
                              textAlign: "right",
                            }}
                          >
                            {waContacts.map((contact, idx) =>
                              contact.href ? (
                                <a
                                  key={`${contact.href}-${idx}`}
                                  href={contact.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style={{
                                    color: "#5a2d0c",
                                    fontWeight: 600,
                                    textDecoration: "underline",
                                  }}
                                >
                                  {contact.label}
                                </a>
                              ) : (
                                <span
                                  key={`${contact.label}-${idx}`}
                                  style={{ color: "#334155" }}
                                >
                                  {contact.label}
                                </span>
                              )
                            )}
                          </div>
                        ) : (
                          <span style={{ color: "#94a3b8" }}>—</span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {totalPages > 1 && (
              <nav
                aria-label="Navigasi halaman Vihara"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "0.45rem",
                  marginTop: "2.75rem",
                  flexWrap: "wrap",
                }}
              >
                <button
                  type="button"
                  onClick={() => handlePageChange(safePage - 1)}
                  disabled={safePage === 1}
                  style={{
                    padding: "0.55rem 1rem",
                    borderRadius: "9999px",
                    border: "1px solid #cbd5e1",
                    backgroundColor: "#ffffff",
                    color: "#0f172a",
                    fontSize: "0.86rem",
                    fontWeight: 600,
                    cursor: safePage === 1 ? "not-allowed" : "pointer",
                    opacity: safePage === 1 ? 0.45 : 1,
                  }}
                >
                  Sebelumnya
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                  (page) => {
                    const isCurrent = page === safePage;
                    return (
                      <button
                        key={page}
                        type="button"
                        onClick={() => handlePageChange(page)}
                        aria-current={isCurrent ? "page" : undefined}
                        style={{
                          minWidth: "2.35rem",
                          height: "2.35rem",
                          padding: "0 0.65rem",
                          borderRadius: "9999px",
                          border: isCurrent
                            ? "1px solid #5a2d0c"
                            : "1px solid #e2e8f0",
                          backgroundColor: isCurrent ? "#5a2d0c" : "#ffffff",
                          color: isCurrent ? "#ffffff" : "#1e293b",
                          fontSize: "0.86rem",
                          fontWeight: isCurrent ? 700 : 500,
                          cursor: "pointer",
                        }}
                      >
                        {page}
                      </button>
                    );
                  }
                )}

                <button
                  type="button"
                  onClick={() => handlePageChange(safePage + 1)}
                  disabled={safePage === totalPages}
                  style={{
                    padding: "0.55rem 1rem",
                    borderRadius: "9999px",
                    border: "1px solid #cbd5e1",
                    backgroundColor: "#ffffff",
                    color: "#0f172a",
                    fontSize: "0.86rem",
                    fontWeight: 600,
                    cursor: safePage === totalPages ? "not-allowed" : "pointer",
                    opacity: safePage === totalPages ? 0.45 : 1,
                  }}
                >
                  Berikutnya
                </button>
              </nav>
            )}
          </>
        )}
      </section>

      <SiteFooter />
    </main>
  );
}