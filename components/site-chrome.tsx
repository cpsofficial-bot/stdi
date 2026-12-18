import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, MessageCircle } from "lucide-react";
import logostdi from "../assets/logo-stdi.png";
import { stdiContact } from "@/lib/vihara-data";

const navItems = [
  ['Beranda', '/'],
  ['Tentang Kami', '/tentang'],
  ['Agenda', '/agenda'],
  ['Reels', '/reels'],
  ['Sangha', '/sangha'],
  ['Vihara', '/vihara'],
  ['Kontak', '/#kontak'],
]

export function SiteHeader() {
  return (
    <>
      <div className="topline">
        <span>JALAN DAMAI, HATI TERBUKA</span>
        <span>TERBUKA UNTUK SEMUA</span>
      </div>
      <header className="site-header wrap">
        <Link href="/" className="brand" aria-label="STDI, beranda">
          <Image
            src={logostdi}
            alt="logo-stdi"
            height={50}
            width={50}
          />
          <span>
            <strong>STDI</strong>
            <small style={{ textTransform: 'uppercase' }}>
              Saṅgha Theravāda Dhammayut Indonesia
            </small>
          </span>
        </Link>
        <nav aria-label="Navigasi utama">
          {navItems.map(([label, href]) => (
            <Link key={label} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <a
          href={stdiContact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="header-cta"
          aria-label={`Hubungi ${stdiContact.name} via WhatsApp ${stdiContact.phoneDisplay}`}
        >
          <MessageCircle size={15} /> Hubungi Kami <ArrowUpRight size={15} />
        </a>
        <details className="mobile-nav">
          <summary aria-label="Buka navigasi">
            <Menu />
          </summary>
          <div>
            {navItems.map(([label, href]) => (
              <Link key={label} href={href}>
                {label}
              </Link>
            ))}
          </div>
        </details>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer wrap">
      <Link href="/" className="brand">
        <Image
          src={logostdi}
          alt="logo-stdi"
          height={42}
          width={42}
        />
        <span>
          <strong>STDI</strong>
          <small>SAṄGHA THERAVĀDA DHAMMAYUT INDONESIA</small>
        </span>
      </Link>
      <p>Sabbe sattā bhavantu sukhitattā — Semoga semua makhluk berbahagia.</p>
      <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
        <a
          href={stdiContact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "12px",
            fontWeight: 600,
            color: "#5a2d0c",
          }}
        >
          <MessageCircle size={14} /> {stdiContact.name}: {stdiContact.phoneDisplay}
        </a>
        <span>© 2026 STDI</span>
      </div>
    </footer>
  );
}
