import React, { useState } from 'react';
import { Menu, X, Code2, MessageCircle, QrCode, ShoppingBag } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/formatters';

const NAV_LINKS = [
  { label: 'Profil Layanan', href: '#layanan' },
  { label: 'Galeri Karya', href: '#portofolio' },
  { label: 'Daftar Paket', href: '#paket' },
  { label: 'Pesan Website', href: '#pemesanan' },
  { label: 'QR Akses', href: '#qr-akses' },
];

export default function Navbar({ selectedPackage, selectedAddonsCount, onOpenQRModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const waLink = buildWhatsAppLink(
    'Halo Flawless Solution, saya ingin konsultasi gratis mengenai pembuatan website untuk bisnis saya.'
  );

  return (
    <header className="sticky top-0 z-40 border-b border-cornflower/30 bg-navy/95 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#beranda" className="flex items-center gap-2.5 group">
          <div>
            <span className="block text-lg font-extrabold tracking-tight text-white">
              Flawless <span className="text-cornflower">Solution</span>
            </span>
            <span className="block text-[11px] font-medium text-cornflower -mt-1">
              Jasa Pembuatan Website
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-white/85 transition-colors hover:text-lime-laser"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onOpenQRModal}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cornflower/40 bg-navy px-3 py-2 text-xs font-semibold text-white transition hover:border-lime-laser hover:text-lime-laser cursor-pointer"
            title="Buka QR Code Akses Cepat"
          >
            <QrCode className="h-4 w-4 text-lime-laser" />
            <span>QR Cepat</span>
          </button>

          <a
            href="#pemesanan"
            className="inline-flex items-center gap-1.5 rounded-xl border border-cornflower/40 bg-cornflower/15 px-3 py-2 text-xs font-semibold text-white transition hover:border-lime-laser hover:bg-cornflower/25"
          >
            <ShoppingBag className="h-4 w-4 text-cornflower" />
            <span className="max-w-[120px] truncate">{selectedPackage?.name}</span>
            {selectedAddonsCount > 0 && (
              <span className="rounded-full bg-lime-laser px-1.5 py-0.5 text-[10px] font-extrabold text-navy">
                +{selectedAddonsCount}
              </span>
            )}
          </a>

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-lime-laser px-4 py-2 text-xs font-extrabold text-navy shadow-sm transition hover:brightness-95"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Konsultasi WA</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenQRModal}
            aria-label="QR Code Akses Cepat"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-cornflower/40 bg-navy text-lime-laser"
          >
            <QrCode className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-cornflower/40 bg-navy text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-cornflower/25 bg-navy px-4 py-4 md:hidden">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-white/90 hover:bg-cornflower/20 hover:text-lime-laser"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-cornflower/20 pt-4">
            <a
              href="#pemesanan"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-cornflower/40 bg-cornflower/20 px-4 py-2.5 text-sm font-bold text-white"
            >
              <ShoppingBag className="h-4 w-4 text-lime-laser" />
              <span>Checkout: {selectedPackage?.name}</span>
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-lime-laser px-4 py-2.5 text-sm font-extrabold text-navy"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Konsultasi Gratis via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
