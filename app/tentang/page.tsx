import type { Metadata } from "next";
import { ArrowDown, Heart, Sparkles } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export const metadata: Metadata = {
  title: "Tentang STDI",
  description:
    "Kenali visi, misi, nilai, dan struktur pelayanan Saṅgha Theravāda Dhammayut Indonesia (STDI).",
};
const values = [
  {
    number: "01",
    title: "Visi",
    text: "Terwujudnya masyarakat yang damai dan bijaksana melalui praktik Dhamma dalam kehidupan sehari-hari.",
  },
  {
    number: "02",
    title: "Misi",
    text: "Menyediakan pembelajaran Dhamma, mendampingi latihan meditasi, dan menebarkan kasih melalui pelayanan sosial.",
  },
  {
    number: "03",
    title: "Nilai kami",
    text: "Kebijaksanaan, welas asih, kesederhanaan, dan kebersamaan menjadi landasan dalam setiap pelayanan.",
  },
];
export default function AboutPage() {
  return (
    <main className="subpage">
      <SiteHeader />
      <section className="subpage-hero wrap">
        <div className="section-index">
          MENGENAL KAMI <span>/</span> TENTANG VIHARA
        </div>
        <h1>
          Ruang untuk berlatih,
          <br />
          <em>bertumbuh, dan berbagi.</em>
        </h1>
        <p>
          Vihara Bodhi Karuna adalah rumah bagi siapa pun yang ingin mengenal
          Dhamma dan menumbuhkan kehidupan yang lebih penuh kesadaran, welas
          asih, serta kebijaksanaan.
        </p>
        <a className="scroll-cue" href="#arah">
          <span>Jelajahi profil vihara</span>
          <ArrowDown size={15} />
        </a>
      </section>
      <section className="about-values" id="arah">
        <div className="wrap about-values-layout">
          <div>
            <div className="section-index light-index">
              ARAH & NILAI <span>/</span> BODHI KARUNA
            </div>
            <h2>
              Hidup dengan
              <br />
              <em>hati yang terjaga.</em>
            </h2>
            <p>
              Menjadi ruang spiritual yang inklusif, tempat setiap orang dapat
              belajar mengakhiri penderitaan dan menumbuhkan kebahagiaan
              bersama.
            </p>
            <div className="about-motif">
              <Sparkles size={18} />
              <span>Belajar · Berlatih · Melayani</span>
            </div>
          </div>
          <div className="about-value-list">
            {values.map((item) => (
              <article key={item.number}>
                <span>{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="organization wrap">
        <div>
          <div className="section-index">
            STRUKTUR PELAYANAN <span>/</span> ORGANISASI
          </div>
          <h2>
            Bertumbuh dalam
            <br />
            <em>kebersamaan.</em>
          </h2>
          <p>
            Pelayanan vihara tumbuh dari kerja bersama Sangha dan umat. Setiap
            bagian menjaga ruang ini tetap terbuka, hangat, dan bermanfaat bagi
            semua.
          </p>
          <div className="org-note">
            <Heart size={16} /> Setiap peran adalah bentuk pelayanan.
          </div>
        </div>
        <div className="org-chart">
          <div className="org-node org-top">
            <Sparkles size={15} />
            <span>PEMBIMBING SPIRITUAL</span>
            <strong>Sangha Vihara</strong>
          </div>
          <div className="org-connector" />
          <div className="org-node org-mid">
            <span>KOORDINASI PELAYANAN</span>
            <strong>Pengurus Vihara</strong>
          </div>
          <div className="org-branches">
            <div className="org-node">
              <span>PEMBINAAN</span>
              <strong>Pendidikan Dhamma</strong>
            </div>
            <div className="org-node">
              <span>KEBERSAMAAN</span>
              <strong>Umat & Relawan</strong>
            </div>
            <div className="org-node">
              <span>KEPEDULIAN</span>
              <strong>Pelayanan Sosial</strong>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
