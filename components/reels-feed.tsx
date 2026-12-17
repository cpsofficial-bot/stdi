"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Play,
  Sparkles,
} from "lucide-react";
import {
  BatikKawungPattern,
  ThaiCornerOrnament,
} from "@/components/cultural-ornaments";

const reels = [
  {
    id: "DfYZUqZTGSn",
    tag: "KOMUNITAS",
    title: "Momen kebersamaan",
    caption:
      "Cuplikan hangat dari kebersamaan umat dan komunitas Saṅgha Theravāda Dhammayut Indonesia (STDI).",
  },
  {
    id: "DfV0bnazlmu",
    tag: "DHAMMA",
    title: "Belajar dan bertumbuh",
    caption:
      "Berbagi langkah kecil penuh kesadaran dalam perjalanan belajar dan mempraktikkan Dhamma.",
  },
  {
    id: "DfT3zgITTX_",
    tag: "INSPIRASI",
    title: "Menjalani Dhamma",
    caption:
      "Cerita, ketenangan, dan inspirasi kebajikan dari berbagai kegiatan vihara binaan STDI.",
  },
];

export function ReelsFeed() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = reels[activeIndex];

  const goPrev = () => {
    setActiveIndex((i) => (i > 0 ? i - 1 : reels.length - 1));
  };

  const goNext = () => {
    setActiveIndex((i) => (i < reels.length - 1 ? i + 1 : 0));
  };

  return (
    <div className="reels-showcase">
      <BatikKawungPattern
        id="batik-reels-showcase"
        color="#B45309"
        opacity={0.045}
      />
      <ThaiCornerOrnament position="top-right" color="#D97A1E" size={115} />
      <ThaiCornerOrnament position="bottom-left" color="#D97A1E" size={115} />

      <div className="reels-showcase-grid">
        {/* Left: Bespoke STDI Phone / Reels Frame */}
        <div className="reels-phone-column">
          <div className="reels-phone-bezel">
            <div className="reels-phone-notch" aria-hidden="true" />
            <div className="reels-phone-screen" key={current.id}>
              <iframe
                src={`https://www.instagram.com/reel/${current.id}/embed/`}
                title={`Instagram reel: ${current.title}`}
                loading="eager"
                scrolling="no"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>

          {/* Floating Prev/Next Controls beside/under Frame */}
          <div className="reels-nav-rail" aria-label="Navigasi reels">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Reel sebelumnya"
              className="reels-rail-btn"
            >
              <ChevronUp size={18} />
            </button>
            <div className="reels-rail-dots" role="tablist" aria-label="Pilih reel">
              {reels.map((r, idx) => (
                <button
                  key={r.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Reel ${idx + 1}: ${r.title}`}
                  className={`reels-rail-dot ${
                    idx === activeIndex ? "is-active" : ""
                  }`}
                  onClick={() => setActiveIndex(idx)}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={goNext}
              aria-label="Reel berikutnya"
              className="reels-rail-btn"
            >
              <ChevronDown size={18} />
            </button>
          </div>
        </div>

        {/* Right: Clean Story Info & Playlist */}
        <div className="reels-info-column">
          <div className="reels-active-info" key={`info-${current.id}`}>
            <div className="reels-counter-pill">
              <Sparkles size={12} />
              <span>
                REEL {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(reels.length).padStart(2, "0")} · {current.tag}
              </span>
            </div>

            <h2>{current.title}</h2>
            <p>{current.caption}</p>

            <a
              href={`https://www.instagram.com/reel/${current.id}/`}
              target="_blank"
              rel="noreferrer"
              className="button-light reels-ig-btn"
            >
              Buka di Instagram <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="reels-playlist">
            <div className="reels-playlist-label">DAFTAR REELS STDI</div>
            <div className="reels-playlist-items">
              {reels.map((reel, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`reels-playlist-card ${
                      isActive ? "is-active" : ""
                    }`}
                  >
                    <span className="reels-play-badge" aria-hidden="true">
                      <Play size={13} fill="currentColor" />
                    </span>
                    <span className="reels-playlist-text">
                      <strong>{reel.title}</strong>
                      <small>
                        Reel {String(idx + 1).padStart(2, "0")} · {reel.tag}
                      </small>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Reel {activeIndex + 1} dari {reels.length}: {current.title}
      </p>
    </div>
  );
}
