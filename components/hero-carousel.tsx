"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface HeroEventItem {
  slug: string;
  title: string;
  excerpt: string;
  dateLabel: string;
  location?: string;
  image: string | StaticImageData;
}

interface HeroCarouselProps {
  slides: HeroEventItem[];
  intervalMs?: number;
}

function formatSlideNumber(num: number): string {
  return String(num).padStart(2, "0");
}

export function HeroCarousel({
  slides,
  intervalMs = 3000,
}: HeroCarouselProps) {
  const total = slides?.length ?? 0;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const isAdjustingScroll = useRef(false);
  const scrollEndTimer = useRef<number | null>(null);

  const extendedSlides =
    total > 1 ? [...slides, ...slides, ...slides] : slides ?? [];

  useEffect(() => {
    const track = trackRef.current;
    if (!track || total <= 1) return;

    isAdjustingScroll.current = true;
    track.scrollTo({
      left: total * track.clientWidth,
      behavior: "auto",
    });

    const release = window.setTimeout(() => {
      isAdjustingScroll.current = false;
    }, 50);

    return () => window.clearTimeout(release);
  }, [total]);

  useEffect(() => {
    return () => {
      if (scrollEndTimer.current) {
        window.clearTimeout(scrollEndTimer.current);
      }
    };
  }, []);

  const scrollToLogicalSlide = (
    targetLogicalIndex: number,
    behavior: ScrollBehavior = "smooth"
  ) => {
    if (total <= 0) return;
    const normalized = ((targetLogicalIndex % total) + total) % total;
    setActiveIndex(normalized);

    const track = trackRef.current;
    if (!track) return;

    const slideWidth = track.clientWidth;
    if (slideWidth === 0) return;

    if (total <= 1) {
      track.scrollTo({ left: 0, behavior });
      return;
    }

    const currentPos = track.scrollLeft / slideWidth;
    const candidates = [
      normalized,
      normalized + total,
      normalized + total * 2,
    ];
    let bestPos = candidates[1];
    let bestDist = Math.abs(candidates[1] - currentPos);

    for (const c of candidates) {
      const dist = Math.abs(c - currentPos);
      if (dist < bestDist) {
        bestDist = dist;
        bestPos = c;
      }
    }

    isAdjustingScroll.current = true;
    track.scrollTo({
      left: bestPos * slideWidth,
      behavior,
    });

    if (scrollEndTimer.current) window.clearTimeout(scrollEndTimer.current);
    scrollEndTimer.current = window.setTimeout(() => {
      isAdjustingScroll.current = false;
    }, 450);
  };

  useEffect(() => {
    if (total <= 1 || isPaused) return;

    const timer = window.setInterval(() => {
      scrollToLogicalSlide(activeIndex + 1, "smooth");
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [total, intervalMs, isPaused, activeIndex]);

  const handleTrackScroll = () => {
    if (isAdjustingScroll.current || total <= 1) return;
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;

    const slideWidth = track.clientWidth;
    const rawIndex = Math.round(track.scrollLeft / slideWidth);
    const logicalIndex = ((rawIndex % total) + total) % total;

    if (logicalIndex !== activeIndex) {
      setActiveIndex(logicalIndex);
    }

    if (scrollEndTimer.current) {
      window.clearTimeout(scrollEndTimer.current);
    }

    scrollEndTimer.current = window.setTimeout(() => {
      if (!trackRef.current) return;
      const currentRaw = Math.round(trackRef.current.scrollLeft / slideWidth);
      if (currentRaw < total || currentRaw >= total * 2) {
        const recenteredIndex = total + (((currentRaw % total) + total) % total);
        isAdjustingScroll.current = true;
        trackRef.current.scrollTo({
          left: recenteredIndex * slideWidth,
          behavior: "auto",
        });
        window.setTimeout(() => {
          isAdjustingScroll.current = false;
        }, 50);
      }
    }, 120);
  };

  if (!slides || total === 0) return null;

  const current = slides[activeIndex];
  const hasRealExcerpt =
    Boolean(current.excerpt) &&
    current.excerpt.trim() !== "-" &&
    current.excerpt.trim().toLowerCase() !== "lorem ipsum";
  const heroSubtitle = hasRealExcerpt
    ? current.excerpt
    : current.location
    ? `Bertempat di ${current.location}. Terbuka untuk umat, keluarga, dan siapa pun yang ingin mengenal Dhamma.`
    : "Terbuka untuk umat, keluarga, dan siapa pun yang ingin berlatih serta mengenal Dhamma bersama.";
  const handlePrev = () => scrollToLogicalSlide(activeIndex - 1, "smooth");
  const handleNext = () => scrollToLogicalSlide(activeIndex + 1, "smooth");

  return (
    <section
      className="hero hero-modern wrap"
      aria-label="Acara utama"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      style={{ position: "relative", overflow: "hidden" }}
    >
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        style={{
          display: "flex",
          flexDirection: "row",
          width: "100%",
          height: "100%",
          overflowX: "auto",
          overflowY: "hidden",
          scrollSnapType: "x mandatory",
          scrollBehavior: "smooth",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {extendedSlides.map((slide, idx) => (
          <div
            key={`${slide.slug}-${idx}`}
            style={{
              position: "relative",
              flex: "0 0 100%",
              width: "100%",
              height: "100%",
              scrollSnapAlign: "start",
              scrollSnapStop: "always",
            }}
          >
            <Image
              src={slide.image}
              alt={slide.title || "Suasana acara di lingkungan STDI"}
              fill
              priority={idx === total}
              sizes="(max-width: 800px) 100vw, 1200px"
              className="hero-image"
            />
            <div className="hero-shade" />
          </div>
        ))}
      </div>

      <div className="hero-content" style={{ pointerEvents: "none" }}>
        <span className="eyebrow light">
          <i /> ACARA UTAMA · {current.dateLabel.toUpperCase()}
        </span>
        <p className="hero-kicker">
          Momen berbagi, tumbuh, dan berlatih bersama
        </p>
        <h1>
          {current.title === "Perayaan Kathina 2026" ? (
            <>
              Merayakan Kathina,
              <br />
              menumbuhkan kebaikan.
            </>
          ) : (
            current.title
          )}
        </h1>
        <p className="hero-description">{heroSubtitle}</p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            flexWrap: "wrap",
            pointerEvents: "auto",
          }}
        >
          <Link href={`/agenda/${current.slug}`} className="button-light">
            Lihat detail acara <ArrowRight size={16} />
          </Link>

          <div
            role="group"
            aria-label="Navigasi slide acara utama"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
            }}
          >
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Acara sebelumnya"
              style={{
                width: "2.35rem",
                height: "2.35rem",
                borderRadius: "9999px",
                border: "1px solid rgba(255, 255, 255, 0.35)",
                backgroundColor: "rgba(15, 23, 42, 0.45)",
                color: "#ffffff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <ArrowLeft size={15} />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Acara berikutnya"
              style={{
                width: "2.35rem",
                height: "2.35rem",
                borderRadius: "9999px",
                border: "1px solid rgba(255, 255, 255, 0.35)",
                backgroundColor: "rgba(15, 23, 42, 0.45)",
                color: "#ffffff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Pilih slide acara utama"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            marginTop: "1.1rem",
            pointerEvents: "auto",
          }}
        >
          {slides.map((slide, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={slide.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Slide ${idx + 1}: ${slide.title}`}
                onClick={() => scrollToLogicalSlide(idx, "smooth")}
                style={{
                  width: isSelected ? "1.75rem" : "0.6rem",
                  height: "0.6rem",
                  borderRadius: "9999px",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  backgroundColor: isSelected
                    ? "#ffffff"
                    : "rgba(255, 255, 255, 0.42)",
                  transition: "all 200ms ease",
                }}
              />
            );
          })}
        </div>
      </div>

      <div className="hero-index">
        <span>{formatSlideNumber(activeIndex + 1)}</span>
        <span className="index-line" />
        <span>{formatSlideNumber(total)}</span>
      </div>

      <span className="hero-caption">
        MENGHADIRKAN KEDAMAIAN DALAM KEHIDUPAN SEHARI-HARI
      </span>
    </section>
  );
}