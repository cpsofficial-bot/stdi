"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Search,
  Sparkles,
  X,
} from "lucide-react";

export interface BuddhistHolidayEvent {
  slug: string;
  title: string;
  category: string;
  date: string;
  dateLabel: string;
  time: string;
  location: string;
  excerpt: string;
}

const MONTH_SHORT_ID = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MEI",
  "JUN",
  "JUL",
  "AGU",
  "SEP",
  "OKT",
  "NOV",
  "DES",
];

type CategoryFilter =
  | "Semua"
  | "PROGRAM STDI"
  | "HARI BESAR BUDDHA"
  | "MASA KATHINA";

export function BuddhistHolidaysSummary({
  events,
}: {
  events: BuddhistHolidayEvent[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("Semua");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((ev) => {
      const matchCat = category === "Semua" || ev.category === category;
      const matchQuery =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.dateLabel.toLowerCase().includes(q) ||
        ev.excerpt.toLowerCase().includes(q) ||
        ev.time.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [events, query, category]);

  return (
    <section
      className="holidays-summary-section"
      aria-labelledby="holidays-summary-title"
    >
      <div className="wrap">
        <div className="holidays-summary-header">
          <div>
            <div className="section-index">
              RINGKASAN JADWAL <span>/</span> 2027
            </div>
            <h2 id="holidays-summary-title">
              Ringkasan Hari Besar <em>Agama Buddha 2027.</em>
            </h2>
            <p className="holidays-summary-lead">
              Panduan cepat seluruh hari suci Buddha tahun 2027 beserta makna
              singkatnya agar umat dapat menemukan jadwal dengan mudah.
            </p>
          </div>
        </div>

        {/* Key Multi-Month Periods Strip (Vassa & Kathina) */}
        <div className="holidays-period-strip">
          <div className="holidays-period-pill">
            <span className="holidays-period-icon">
              <CalendarDays size={16} />
            </span>
            <div>
              <small>MASA VASSA 2027</small>
              <strong>19 Juli – 15 Oktober 2027</strong>
            </div>
          </div>
          <div className="holidays-period-pill is-kathina">
            <span className="holidays-period-icon">
              <Sparkles size={16} />
            </span>
            <div>
              <small>MASA KATHINA 2027</small>
              <strong>16 Oktober – 13 November 2027</strong>
            </div>
          </div>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="holidays-toolbar">
          <div className="holidays-search-wrap">
            <Search size={16} className="holidays-search-icon" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari hari besar (cth: Waisak, Magha, Asalha, Vassa, Kathina)..."
              aria-label="Cari hari besar agama Buddha"
              className="holidays-search-input"
            />
            {query && (
              <button
                type="button"
                className="holidays-search-clear"
                aria-label="Hapus pencarian"
                onClick={() => setQuery("")}
              >
                <X size={13} />
              </button>
            )}
          </div>

          <div
            className="holidays-filter-pills"
            role="group"
            aria-label="Filter kategori hari besar"
          >
            {(
              [
                ["Semua", "Semua"],
                ["PROGRAM STDI", "Program STDI"],
                ["HARI BESAR BUDDHA", "Hari Suci Utama"],
                ["MASA KATHINA", "Masa Kathina"],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setCategory(val)}
                aria-pressed={category === val}
                className={`holidays-filter-pill ${
                  category === val ? "is-active" : ""
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Count & Chronological Order Guide */}
        <div className="holidays-count-bar">
          <span>
            Menampilkan <strong>{filtered.length}</strong> dari{" "}
            <strong>{events.length}</strong> agenda &amp; hari besar Buddha
          </span>
          <small>Diurutkan secara kronologis (Desember 2026 – November 2027)</small>
        </div>

        {/* Scannable Summary Grid */}
        {filtered.length > 0 ? (
          <div className="holidays-grid">
            {filtered.map((event) => {
              const orderNumber =
                events.findIndex((item) => item.slug === event.slug) + 1;
              const parts = event.date.split("-");
              const monthIdx = Math.max(0, Number(parts[1]) - 1);
              const dayNum = parts[2] ?? "";
              const monthShort = MONTH_SHORT_ID[monthIdx] ?? "";
              const isNational = event.date === "2027-05-20";

              return (
                <Link
                  key={event.slug}
                  href={`/agenda/${event.slug}`}
                  className="holiday-summary-card"
                >
                  <div className="holiday-card-top">
                    <div className="holiday-date-badge">
                      <strong>{dayNum}</strong>
                      <small>{monthShort}</small>
                    </div>
                    <div className="holiday-card-heading">
                      <div className="holiday-card-meta-row">
                        <div className="holiday-card-tags">
                          <span className="holiday-cat-tag">
                            {event.category}
                          </span>
                          {isNational && (
                            <span className="holiday-nat-tag">
                              Libur Nasional
                            </span>
                          )}
                        </div>
                        <span
                          className="holiday-order-badge"
                          aria-label={`Urutan ke-${orderNumber}`}
                        >
                          {String(orderNumber).padStart(2, "0")}
                        </span>
                      </div>
                      <h3>{event.title}</h3>
                      <span className="holiday-date-full">
                        {event.dateLabel}
                      </span>
                    </div>
                  </div>

                  <p className="holiday-card-excerpt">{event.excerpt}</p>

                  <div className="holiday-card-footer">
                    <span>{event.time}</span>
                    <strong>
                      Penjelasan lengkap <ArrowRight size={14} />
                    </strong>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="holidays-empty">
            <p>
              Tidak ditemukan hari besar yang cocok dengan &ldquo;{query}
              &rdquo;.
            </p>
            <button
              type="button"
              className="button-light"
              onClick={() => {
                setQuery("");
                setCategory("Semua");
              }}
            >
              Tampilkan Semua Hari Besar
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
