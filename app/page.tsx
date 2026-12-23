import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  MessageCircle,
  MoveRight,
  Play,
  Sparkles,
} from "lucide-react";
import {
  events,
  sangha,
  stddiStats,
  stdiContact,
  viharaList,
} from "@/lib/vihara-data";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { HeroCarousel } from "@/components/hero-carousel";
import { IndonesiaViharaMap } from "@/components/indonesia-vihara-map";
import { PortraitMedia } from "@/components/portrait-media";
import { Reveal } from "@/components/reveal";
import {
  BatikKawungPattern,
  ThaiCornerOrnament,
  ThaiKanokDivider,
} from "@/components/cultural-ornaments";

const MONTH_SHORT_ID = [
  "JAN", "FEB", "MAR", "APR", "MEI", "JUN",
  "JUL", "AGU", "SEP", "OKT", "NOV", "DES",
];

function getInitials(fullName: string): string {
  const cleaned = fullName.replace(/^Bhikkhu\s+/i, "").trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length === 0) return "ST";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

export default function Home() {
  const heroSlides = events.slice(0, 4);
  const featuredEvents = events.slice(0, 3);
  const featuredSangha = sangha.slice(0, 4);
  const avatarPreview = sangha.slice(0, 5);

  const cityCounts = new Map<string, number>();
  for (const item of viharaList) {
    cityCounts.set(item.kota, (cityCounts.get(item.kota) ?? 0) + 1);
  }
  const topCities = Array.from(cityCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([city]) => city);

  return (
    <main id="beranda">
      <SiteHeader />

      {/* HIGHLIGHT UTAMA: PETA PERSEBARAN VIHARA STDI INDONESIA */}
      <IndonesiaViharaMap
        viharaList={viharaList}
        sanghaCount={sangha.length}
        umatCountLabel={stddiStats.umatCountLabel}
      />

      <div className="wrap home-divider-wrap">
        <ThaiKanokDivider />
      </div>

      {/* 01 / BERITA & RINGKASAN KEGIATAN */}
      <section className="news-section news-section-featured">
        <div className="wrap">
          <Reveal>
            <div className="section-heading">
              <div>
                <div className="section-index">
                  01 <span>/</span> BERITA &amp; RINGKASAN KEGIATAN
                </div>
                <h2>
                  Agenda yang akan <em>datang.</em>
                </h2>
              </div>
              <Link href="/agenda" className="text-link">
                Semua agenda <MoveRight size={16} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={80} style={{ marginTop: "32px" }}>
            <HeroCarousel slides={heroSlides} />
          </Reveal>

          <div className="event-grid-modern">
            {featuredEvents.map((event, idx) => {
              const dayNum = event.date.slice(-2);
              const monthShort = MONTH_SHORT_ID[Number(event.date.slice(5, 7)) - 1];

              return (
                <Reveal key={event.slug} delay={idx * 90}>
                  <Link
                    href={`/agenda/${event.slug}`}
                    className="event-card-modern"
                  >
                    <div className="event-card-media">
                      <Image
                        src={event.image}
                        alt={event.title}
                        fill
                        sizes="(max-width: 700px) 92vw, 380px"
                      />
                      <span className="event-date-pill">
                        <strong>{dayNum}</strong>
                        <small>{monthShort}</small>
                      </span>
                      <span className="event-cat-pill">{event.category}</span>
                    </div>
                    <div className="event-card-body">
                      <h3>{event.title}</h3>
                      <div className="event-meta-list">
                        <span>
                          <CalendarDays size={14} /> {event.dateLabel}
                        </span>
                        <span>
                          <Clock3 size={14} /> {event.time}
                        </span>
                        <span>
                          <MapPin size={14} /> {event.location}
                        </span>
                      </div>
                      <span className="event-card-cta">
                        Lihat detail acara <ArrowRight size={15} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02 / JELAJAHI STDI — BENTO GRID */}
      <section className="bento-section wrap">
        <Reveal>
          <div className="section-heading">
            <div>
              <div className="section-index">
                02 <span>/</span> JELAJAHI STDI
              </div>
              <h2>
                Ruang untuk berlatih, <em>bertumbuh &amp; berbagi.</em>
              </h2>
            </div>
            <Link href="/tentang" className="text-link">
              Tentang STDI <MoveRight size={16} />
            </Link>
          </div>
        </Reveal>

        <div className="bento-grid">
          {/* Card 1: Jejaring Vihara (Batik Sogan Surface) */}
          <Reveal className="bento-card bento-vihara" delay={40}>
            <BatikKawungPattern
              id="batik-bento-vihara"
              color="#F7C348"
              opacity={0.11}
            />
            <ThaiCornerOrnament position="top-right" color="#F7C348" size={120} />

            <div>
              <span className="bento-tag">
                <MapPin size={13} /> JEJARING VIHARA 2026
              </span>
              <h3>Temukan Vihara &amp; Cetiya terdekat di kota Anda.</h3>
              <p>
                Jelajahi {viharaList.length} vihara, cetiya, wisma, dan pusat
                meditasi di bawah naungan STDI lengkap dengan alamat, Kepala
                Vihara, serta kontak WhatsApp pengurus.
              </p>
              <div className="city-chips">
                {topCities.map((city) => (
                  <Link href="/vihara" key={city} className="city-chip">
                    {city}
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/vihara" className="bento-footer">
              <span>Lihat seluruh {viharaList.length} lokasi vihara</span>
              <span className="bento-arrow-btn" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
            </Link>
          </Reveal>

          {/* Card 2: Sangha Pembimbing (Saffron-Gold Surface) */}
          <Reveal className="bento-card bento-sangha" delay={120}>
            <ThaiCornerOrnament position="top-right" color="#5A2D0C" size={96} />
            <div>
              <span className="bento-tag">
                <Sparkles size={13} /> PARA PEMBIMBING
              </span>
              <h3>Mengenal {sangha.length} anggota Sangha.</h3>
              <p>
                Telusuri profil Mahathera, Thera, Majjhima, hingga Navaka yang
                membimbing umat dalam praktik Dhamma.
              </p>
              <div className="avatar-stack" aria-hidden="true">
                {avatarPreview.map((monk) => (
                  <div className="avatar-circle" key={monk.id}>
                    <PortraitMedia
                      image={monk.image}
                      alt={monk.upasampada.name}
                      initials={getInitials(monk.upasampada.name)}
                    />
                  </div>
                ))}
                <span className="avatar-more">+{sangha.length - 5} Bhikkhu</span>
              </div>
            </div>

            <Link href="/sangha" className="bento-footer">
              <span>Buka direktori Sangha</span>
              <span className="bento-arrow-btn" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
            </Link>
          </Reveal>

          {/* Card 3: Reels & Momen */}
          <Reveal className="bento-card bento-reels" delay={160}>
            <div>
              <span className="bento-tag">
                <Play size={12} /> REELS &amp; CERITA
              </span>
              <h3>Momen singkat penuh kehangatan.</h3>
              <p>
                Tonton cuplikan kegiatan, kebersamaan umat, dan inspirasi Dhamma
                sehari-hari dalam format video pendek.
              </p>
            </div>
            <Link href="/reels" className="bento-footer">
              <span>Tonton Reels sekarang</span>
              <span className="bento-arrow-btn" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
            </Link>
          </Reveal>

          {/* Card 4: Tentang & Kalender */}
          <Reveal className="bento-card bento-about" delay={220}>
            <BatikKawungPattern
              id="batik-bento-about"
              color="#7A3E12"
              opacity={0.055}
            />
            <div>
              <span className="bento-tag">
                <CalendarDays size={13} /> AGENDA &amp; PROFIL
              </span>
              <h3>Tradisi Theravāda dalam kehidupan masa kini.</h3>
              <p>
                Memadukan keluhuran tradisi hutan Thailand dengan keramahan
                budaya Nusantara—terbuka untuk belajar, bermeditasi, dan
                melayani bersama.
              </p>
            </div>
            <Link href="/tentang" className="bento-footer">
              <span>Pelajari visi, misi &amp; struktur STDI</span>
              <span className="bento-arrow-btn" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 03 / CUPLIKAN PARA PEMBIMBING */}
      <section className="sangha-preview-section wrap">
        <Reveal>
          <div className="section-heading">
            <div>
              <div className="section-index">
                03 <span>/</span> PARA PEMBIMBING
              </div>
              <h2>
                Sahabat dalam <em>perjalanan Dhamma.</em>
              </h2>
            </div>
            <Link href="/sangha" className="text-link">
              Lihat semua {sangha.length} Sangha <MoveRight size={16} />
            </Link>
          </div>
        </Reveal>

        <div className="sangha-preview-grid">
          {featuredSangha.map((person, idx) => (
            <Reveal key={person.id} delay={idx * 80}>
              <Link
                href={`/sangha/${person.id}`}
                className="sangha-preview-card"
              >
                <div className="sangha-preview-photo">
                  <PortraitMedia
                    image={person.image}
                    alt={`Potret ${person.upasampada.name}`}
                    initials={getInitials(person.upasampada.name)}
                  />
                </div>
                <div className="sangha-preview-meta">
                  <span className="sangha-level-badge">{person.level}</span>
                  <h3>{person.upasampada.name}</h3>
                  <p>
                    {person.domisili !== "-"
                      ? person.domisili
                      : "Saṅgha Theravāda Dhammayut Indonesia"}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 04 / SAMPAI JUMPA — BATIK + THAI ORNAMENT CTA */}
      <section className="visit-section" id="kontak">
        <BatikKawungPattern
          id="batik-visit-cta"
          color="#F7C348"
          opacity={0.11}
        />
        <ThaiCornerOrnament position="top-right" color="#F7C348" size={140} />
        <ThaiCornerOrnament position="bottom-left" color="#F7C348" size={140} />

        <div className="wrap visit-inner" style={{ position: "relative", zIndex: 1 }}>
          <Reveal>
            <div className="section-index light-index">
              04 <span>/</span> SAMPAI JUMPA
            </div>
            <h2>
              Selalu ada ruang
              <br />
              untuk <em>Anda.</em>
            </h2>
          </Reveal>
          <Reveal delay={120} className="visit-details">
            <p>
              Datang untuk beribadah, belajar Dhamma, bermeditasi, atau sekadar
              mengenal suasana vihara di kota Anda. Pintu kami selalu terbuka
              dengan hangat.
            </p>
            <div className="visit-line">
              <MapPin size={15} />
              <span>{viharaList.length} Vihara &amp; Cetiya di {cityCounts.size}+ wilayah Indonesia &amp; India</span>
            </div>
            <div className="visit-line">
              <MessageCircle size={15} />
              <a
                href={stdiContact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "underline", fontWeight: 600 }}
              >
                {stdiContact.name}: {stdiContact.phoneDisplay}
              </a>
            </div>
            <div className="visit-line">
              <Sparkles size={15} />
              <span>Terbuka untuk umat, keluarga, dan pemula</span>
            </div>
            <div className="visit-actions">
              <a
                href={stdiContact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="button-light"
              >
                <MessageCircle size={16} /> Hubungi WhatsApp STDI <ArrowRight size={16} />
              </a>
              <Link href="/vihara" className="button-outline-light">
                Cari Vihara Terdekat
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
