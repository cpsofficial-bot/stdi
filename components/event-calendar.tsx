"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, Moon } from "lucide-react";
import {
  CALENDAR_HOLIDAYS_2027,
  CALENDAR_UPOSATHA_2027,
  KATHINA_PERIOD_2027,
  type UposathaPhase,
} from "@/lib/calendar-2027";

type EventItem = {
  slug: string;
  title: string;
  category: string;
  date: string;
  dateLabel: string;
  time: string;
  location: string;
  excerpt: string;
  image: string;
};

const months = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const weekdays = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

function formatDateKey(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(
    2,
    "0"
  )}`;
}

function UposathaDot({ phase }: { phase: UposathaPhase }) {
  return (
    <span
      className={`uposatha-dot phase-${phase}`}
      title={
        phase === "purnama"
          ? "Uposatha purnama"
          : phase === "bulan_mati"
          ? "Uposatha bulan mati"
          : phase === "bulan_muda"
          ? "Uposatha 8 ค่ำ (bulan muda)"
          : "Uposatha 8 ค่ำ (bulan tua)"
      }
      aria-hidden="true"
    />
  );
}

export function EventCalendar({ events }: { events: EventItem[] }) {
  const [month, setMonth] = useState(0); // Januari 2027
  const [year, setYear] = useState(2027);

  const days = useMemo(() => {
    const first = new Date(year, month, 1).getDay(); // 0 = Minggu
    const total = new Date(year, month + 1, 0).getDate();
    const cells = [
      ...Array(first).fill(null),
      ...Array.from({ length: total }, (_, i) => i + 1),
    ];
    // Pad to 42 cells (6 full rows) so calendar height never jumps between months
    while (cells.length < 42) {
      cells.push(null);
    }
    return cells;
  }, [month, year]);

  const changeMonth = (delta: number) => {
    const next = new Date(year, month + delta, 1);
    setMonth(next.getMonth());
    setYear(next.getFullYear());
  };

  const monthPrefix = `${year}-${String(month + 1).padStart(2, "0")}-`;

  const monthHolidays = useMemo(
    () => CALENDAR_HOLIDAYS_2027.filter((h) => h.date.startsWith(monthPrefix)),
    [monthPrefix]
  );

  const monthUposatha = useMemo(
    () => CALENDAR_UPOSATHA_2027.filter((u) => u.date.startsWith(monthPrefix)),
    [monthPrefix]
  );

  const holidaysByDate = useMemo(() => {
    const map = new Map<string, typeof monthHolidays>();
    for (const h of monthHolidays) {
      const list = map.get(h.date) ?? [];
      list.push(h);
      map.set(h.date, list);
    }
    return map;
  }, [monthHolidays]);

  const uposathaByDate = useMemo(() => {
    const map = new Map<string, (typeof monthUposatha)[number]>();
    for (const u of monthUposatha) {
      map.set(u.date, u);
    }
    return map;
  }, [monthUposatha]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, EventItem>();
    for (const ev of events) {
      if (ev.date.startsWith(monthPrefix)) {
        map.set(ev.date, ev);
      }
    }
    return map;
  }, [events, monthPrefix]);

  return (
    <div className="calendar-card calendar-2027">
      <div className="calendar-top">
        <div>
          <span className="calendar-overline">
            KALENDER LIBUR &amp; HARI SUCI BUDDHA
          </span>
          <h3>
            {months[month]} <span>{year}</span>
          </h3>
        </div>
        <div className="calendar-controls">
          <button
            type="button"
            aria-label="Bulan sebelumnya"
            onClick={() => changeMonth(-1)}
          >
            <ArrowLeft size={17} />
          </button>
          <button
            type="button"
            aria-label="Bulan berikutnya"
            onClick={() => changeMonth(1)}
          >
            <ArrowRight size={17} />
          </button>
        </div>
      </div>

      {/* Quick 12-Month Jump Strip for 2027 */}
      <div className="cal-month-strip" role="tablist" aria-label="Pilih bulan 2027">
        {months.map((m, idx) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={year === 2027 && month === idx}
            className={`cal-month-tab ${
              year === 2027 && month === idx ? "is-active" : ""
            }`}
            onClick={() => {
              setYear(2027);
              setMonth(idx);
            }}
          >
            {m.slice(0, 3)}
          </button>
        ))}
      </div>

      {/* Legend Bar */}
      <div className="cal-legend" aria-label="Keterangan warna kalender">
        <span>
          <i className="cal-swatch is-buddhist" /> Hari Besar Buddha
        </span>
        <span>
          <i className="cal-swatch is-kathina" /> Masa Kathina
        </span>
        <span>
          <i className="cal-swatch is-national" /> Libur Nasional
        </span>
        <span>
          <i className="cal-swatch is-cuti" /> Cuti Bersama
        </span>
        <span>
          <UposathaDot phase="purnama" /> Purnama
        </span>
        <span>
          <UposathaDot phase="bulan_mati" /> Bulan Mati
        </span>
        <span>
          <UposathaDot phase="bulan_muda" /> 8 ค่ำ
        </span>
      </div>

      {/* Wide 2-Column Body: Calendar Grid Left + Notes & Uposatha Right */}
      <div className="cal-body-split">
        {/* Calendar Grid */}
        <div className="calendar-grid">
        {weekdays.map((day, idx) => (
          <span
            className={`weekday ${idx === 0 ? "is-sunday" : ""}`}
            key={day}
          >
            {day}
          </span>
        ))}
        {days.map((day, index) => {
          if (!day) {
            return (
              <div className="calendar-cell" key={`${year}-${month}-${index}`} />
            );
          }

          const dateKey = formatDateKey(year, month, day);
          const dayOfWeek = index % 7;
          const isSunday = dayOfWeek === 0;
          const dayHolidays = holidaysByDate.get(dateKey) ?? [];
          const uposatha = uposathaByDate.get(dateKey);
          const event = eventsByDate.get(dateKey);

          const hasBuddhist = dayHolidays.some((h) => h.type === "buddhist");
          const hasNational = dayHolidays.some((h) => h.type === "national");
          const hasCuti = dayHolidays.some((h) => h.type === "cuti");
          const isKathina =
            dateKey >= KATHINA_PERIOD_2027.start &&
            dateKey <= KATHINA_PERIOD_2027.end;

          const dayClasses = [
            "calendar-day",
            isSunday ? "is-sunday" : "",
            hasBuddhist ? "is-buddhist" : "",
            !hasBuddhist && hasNational ? "is-national" : "",
            !hasBuddhist && !hasNational && hasCuti ? "is-cuti" : "",
            isKathina ? "is-kathina" : "",
          ]
            .filter(Boolean)
            .join(" ");

          const tooltipParts = [
            ...(event?.category === "PROGRAM STDI" ? [event.title] : []),
            ...dayHolidays.map((h) => h.title),
            ...(uposatha ? [`Uposatha ${uposatha.label}`] : []),
          ];
          const tooltip = tooltipParts.join(" · ");

          const content = (
            <>
              <span>{day}</span>
              {uposatha && <UposathaDot phase={uposatha.phase} />}
            </>
          );

          return (
            <div className="calendar-cell" key={`${year}-${month}-${index}`}>
              {event ? (
                <Link
                  href={`/agenda/${event.slug}`}
                  className={dayClasses}
                  title={tooltip || event.title}
                  aria-label={`${day} ${months[month]} ${year}: ${
                    tooltip || event.title
                  }`}
                >
                  {content}
                </Link>
              ) : (
                <span
                  className={dayClasses}
                  title={tooltip || undefined}
                  aria-label={
                    tooltip
                      ? `${day} ${months[month]} ${year}: ${tooltip}`
                      : undefined
                  }
                >
                  {content}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Monthly Details: Hari Penting + Uposatha */}
      <div className="calendar-upcoming">
        <div className="upcoming-heading">
          <span>
            <CalendarDays size={15} /> HARI PENTING &amp; HARI BESAR BUDDHA
          </span>
          <span>{monthHolidays.length} keterangan</span>
        </div>

        {monthHolidays.length > 0 ? (
          <div className="cal-notes-list">
            {monthHolidays.map((item, idx) => {
              const dayNum = item.date.slice(-2);
              const badgeLabel =
                item.type === "buddhist"
                  ? "Hari Besar Buddha"
                  : item.type === "national"
                  ? "Libur Nasional"
                  : "Cuti Bersama";

              const inner = (
                <>
                  <span className={`cal-note-date is-${item.type}`}>
                    {dayNum}
                    <small>{months[month].slice(0, 3).toUpperCase()}</small>
                  </span>
                  <span className="cal-note-copy">
                    <strong>{item.title}</strong>
                    <small>{badgeLabel}</small>
                  </span>
                  {item.slug && <ArrowRight size={15} />}
                </>
              );

              return item.slug ? (
                <Link
                  key={`${item.date}-${idx}`}
                  href={`/agenda/${item.slug}`}
                  className="cal-note-item is-link"
                >
                  {inner}
                </Link>
              ) : (
                <div key={`${item.date}-${idx}`} className="cal-note-item">
                  {inner}
                </div>
              );
            })}
          </div>
        ) : (
          <p className="calendar-empty">
            Tidak ada hari libur nasional atau hari besar Buddha pada bulan ini.
          </p>
        )}

        {monthUposatha.length > 0 && (
          <div className="cal-uposatha-box">
            <div className="upcoming-heading">
              <span>
                <Moon size={14} /> JADWAL UPOSATHA (THAILAND พ.ศ. 2570)
              </span>
              <span>{monthUposatha.length} hari</span>
            </div>
            <div className="cal-uposatha-chips">
              {monthUposatha.map((u) => (
                <span key={u.date} className="cal-uposatha-chip">
                  <UposathaDot phase={u.phase} />
                  <strong>
                    {Number(u.date.slice(-2))} {months[month].slice(0, 3)}
                  </strong>
                  <small>{u.label}</small>
                </span>
              ))}
            </div>
          </div>
        )}

        <p className="cal-source-note">
          Sumber: SKB 3 Menteri 2027 (Libur Nasional &amp; Cuti Bersama) ·
          Kalender Lunar Thailand พ.ศ. 2570 (Hari Besar Buddha &amp; Uposatha).
        </p>
      </div>
      </div>
    </div>
  );
}
