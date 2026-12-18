import type { Metadata } from "next";
import { events } from "@/lib/vihara-data";
import { EventCalendar } from "@/components/event-calendar";
import { BuddhistHolidaysSummary } from "@/components/buddhist-holidays-summary";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export const metadata: Metadata = {
  title: "Agenda & Kegiatan",
  description:
    "Kalender puja bakti, meditasi, pendidikan Dhamma, dan kegiatan Saṅgha Theravāda Dhammayut Indonesia (STDI).",
};
export default function AgendaPage() {
  return (
    <main className="subpage">
      <SiteHeader />
      <section className="subpage-hero wrap">
        <div className="section-index">
          RUANG UNTUK BERKUMPUL <span>/</span> AGENDA
        </div>
        <h1>
          Waktu untuk hadir,
          <br />
          <em>belajar, dan berbagi.</em>
        </h1>
        <p>
          Temukan jadwal hari besar agama Buddha, Uposatha, dan kegiatan STDI
          tahun 2027. Terbuka bagi umat, keluarga, dan siapa pun yang ingin
          mengenal Dhamma.
        </p>
      </section>
      <section className="agenda-layout agenda-layout-full wrap">
        <div className="agenda-calendar">
          <EventCalendar events={events} />
        </div>
      </section>
      <BuddhistHolidaysSummary events={events} />
      <SiteFooter />
    </main>
  );
}
