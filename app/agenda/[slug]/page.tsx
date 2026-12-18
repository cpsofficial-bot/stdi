import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  ExternalLink,
  HeartHandshake,
  MapPin,
  MessageCircle,
  ScrollText,
} from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { events } from "@/lib/vihara-data";

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = events.find((item) => item.slug === slug);
  return { title: event?.title ?? "Agenda", description: event?.excerpt };
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = events.find((item) => item.slug === slug);
  if (!event) notFound();

  const hasRichDetails = Boolean(
    event.activities ||
      event.requirements ||
      event.donation ||
      event.contacts ||
      event.registrationUrl
  );

  return (
    <main className="detail-page">
      <SiteHeader />
      <div className="wrap detail-back">
        <Link className="back-link" href="/agenda">
          <ArrowLeft size={16} /> Kembali ke agenda
        </Link>
      </div>

      <article className="event-article wrap">
        <div className="section-index">
          AGENDA STDI <span>/</span> {event.category}
        </div>
        <h1>{event.title}</h1>
        <p className="event-lead">{event.excerpt}</p>

        <div className="event-facts">
          <span>
            <CalendarDays size={16} />
            {event.dateLabel}
          </span>
          <span>
            <Clock3 size={16} />
            {event.time}
          </span>
          <span>
            <MapPin size={16} />
            {event.location}
          </span>
        </div>

        {(event.registrationUrl || event.mapsUrl) && (
          <div className="event-primary-actions">
            {event.registrationUrl && (
              <a
                href={event.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button-light"
              >
                Daftar Sekarang (Google Form) <ExternalLink size={15} />
              </a>
            )}
            {event.mapsUrl && (
              <a
                href={event.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="event-maps-btn"
              >
                <MapPin size={15} /> Buka Lokasi di Google Maps{" "}
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        )}

        {event.isPoster ? (
          <div className="event-poster-wrap">
            <Image
              src={event.image}
              alt={`Poster resmi ${event.title}`}
              width={900}
              height={1125}
              priority
              className="event-poster-img"
            />
          </div>
        ) : (
          <div className="event-cover">
            <Image
              src={event.image}
              alt={`Ilustrasi suasana untuk ${event.title}`}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 1100px"
            />
          </div>
        )}

        <div className="event-body">
          <div className="event-body-label">TENTANG KEGIATAN</div>
          <div>
            <p>{event.body}</p>

            {hasRichDetails && (
              <div className="event-rich-grid">
                {event.activities && event.activities.length > 0 && (
                  <section className="event-info-card">
                    <h2>
                      <CheckCircle2 size={17} /> Kegiatan Program
                    </h2>
                    <ol>
                      {event.activities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ol>
                  </section>
                )}

                {event.requirements && event.requirements.length > 0 && (
                  <section className="event-info-card">
                    <h2>
                      <ScrollText size={17} /> Persyaratan Mengikuti Program
                    </h2>
                    <ol>
                      {event.requirements.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ol>
                  </section>
                )}

                {event.donation && (
                  <section className="event-info-card is-highlight">
                    <h2>
                      <HeartHandshake size={17} /> Dana Sukarela
                    </h2>
                    <p className="event-donation-intro">
                      Bagi Anda yang ingin membantu program ini melalui dana
                      (sukarela), dapat disalurkan melalui:
                    </p>
                    <div className="event-bank-box">
                      <small>{event.donation.foundation}</small>
                      <strong>
                        {event.donation.bank} {event.donation.accountNumber}
                      </strong>
                      <span>{event.donation.note}</span>
                    </div>
                  </section>
                )}

                {event.contacts && event.contacts.length > 0 && (
                  <section className="event-info-card">
                    <h2>
                      <MessageCircle size={17} /> Informasi &amp; Pendaftaran
                    </h2>
                    <div className="event-contact-list">
                      {event.contacts.map((c) => (
                        <a
                          key={c.phone}
                          href={c.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="event-contact-row"
                        >
                          <span>{c.label}</span>
                          <strong>{c.phone}</strong>
                        </a>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            )}

            <div className="event-callout">
              <span>Semua umat dan keluarga dipersilakan hadir.</span>
              <span>Mettacittena — Saṅgha Theravāda Dhammayut Indonesia.</span>
            </div>
            <Link href="/agenda" className="text-link">
              Jelajahi agenda lainnya <ArrowLeft size={16} />
            </Link>
          </div>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
