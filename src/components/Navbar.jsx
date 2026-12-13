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
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#beranda" className="flex items-center gap-2.5 group">
          {/* <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm transition-transform group-hover:scale-105">
            <Code2 className="h-5 w-5" />
          </div> */}
          <div>
            <span className="block text-lg font-extrabold tracking-tight text-slate-900">
              Flawless <span className="text-blue-600">Solution</span>
            </span>
            <span className="block text-[11px] font-medium text-slate-500 -mt-1">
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
              className="text-sm font-semibold text-slate-600 transition-colors hover:text-blue-600"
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
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
            title="Buka QR Code Akses Cepat"
          >
            <QrCode className="h-4 w-4 text-blue-600" />
            <span>QR Cepat</span>
          </button>

          <a
            href="#pemesanan"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50"
          >
            <ShoppingBag className="h-4 w-4 text-blue-600" />
            <span className="max-w-[120px] truncate">{selectedPackage?.name}</span>
            {selectedAddonsCount > 0 && (
              <span className="rounded-full bg-blue-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                +{selectedAddonsCount}
              </span>
            )}
          </a>

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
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
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700"
          >
            <QrCode className="h-5 w-5 text-blue-600" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-blue-600"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4">
            <a
              href="#pemesanan"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Checkout: {selectedPackage?.name}</span>
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white"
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
