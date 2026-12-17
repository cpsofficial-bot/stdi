import type { Metadata } from "next";
import { ReelsFeed } from "@/components/reels-feed";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export const metadata: Metadata = {
  title: "Reels STDI",
  description:
    "Kumpulan video singkat tentang kegiatan, kebersamaan, dan perjalanan Dhamma bersama STDI.",
};

export default function ReelsPage() {
  return (
    <main className="reels-page">
      <SiteHeader />
      <section className="reels-content wrap" aria-labelledby="reels-title">
        <div className="reels-heading">
          <div>
            <div className="section-index">
              CERITA DALAM VIDEO <span>/</span> REELS STDI
            </div>
            <h1 id="reels-title">
              Momen untuk <em>dibagikan.</em>
            </h1>
          </div>
          <p>
            Pilih video dari daftar atau gunakan tombol navigasi untuk
            menyaksikan momen kebersamaan STDI.
          </p>
        </div>
        <ReelsFeed />
      </section>
      <SiteFooter />
    </main>
  );
}
