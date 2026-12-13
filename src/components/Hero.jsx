import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Laptop,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { buildWhatsAppLink } from '../utils/formatters';

export default function Hero() {
  const [previewDevice, setPreviewDevice] = useState('desktop');

  const waConsultLink = buildWhatsAppLink(
    'Halo tim Flawless Solution, saya mau konsultasi pembuatan website yang responsif di HP dan laptop.'
  );

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-cornflower pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Subtle decorative glow using the 3-color palette */}
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-white/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-navy/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-navy px-3.5 py-1.5 text-xs font-bold text-lime-laser shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Spesialis Website Bisnis & Toko Online Modern</span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-navy sm:text-5xl sm:leading-[1.12]">
            Website Bisnis Profesional,{' '}
            <span className="inline-block rounded-xl bg-navy px-2.5 py-0.5 text-lime-laser">
              Responsif di Ponsel &amp; Laptop
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-navy/90 sm:text-lg">
            Tingkatkan omzet dan kepercayaan pelanggan dengan website berdesain modern, harga paket
            transparan tanpa biaya tersembunyi, serta dukungan konsultasi WhatsApp langsung bersama
            developer.
          </p>

          {/* Key Guarantees */}
          <div className="mt-6 grid grid-cols-1 gap-2.5 text-sm font-bold text-navy sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-lime-laser drop-shadow-sm" />
              <span>Gratis Domain &amp; SSL Tahun Pertama</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-lime-laser drop-shadow-sm" />
              <span>Tampil Sempurna di HP &amp; Desktop</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-lime-laser drop-shadow-sm" />
              <span>Selesai Mulai 3 Hari Kerja</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-lime-laser drop-shadow-sm" />
              <span>Garansi Perbaikan 6 Bulan</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#paket"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-lime-laser px-6 py-3.5 text-sm font-extrabold text-navy shadow-lg shadow-navy/20 transition hover:brightness-95"
            >
              <span>Lihat Daftar Paket Transparan</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={waConsultLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-navy/90"
            >
              <MessageCircle className="h-4 w-4 text-lime-laser" />
              <span>Konsultasi Gratis via WhatsApp</span>
            </a>
          </div>

          {/* Social Proof Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-navy/20 pt-6 text-xs font-semibold text-navy">
            <div>
              <span className="block text-xl font-extrabold text-navy">180+</span>
              Website Bisnis Tayang
            </div>
            <div className="h-8 w-px bg-navy/20" />
            <div>
              <span className="block text-xl font-extrabold text-navy">4.9 / 5</span>
              Kepuasan Klien UMKM &amp; Korporat
            </div>
            <div className="h-8 w-px bg-navy/20" />
            <div className="flex items-center gap-1.5 font-bold text-navy">
              <ShieldCheck className="h-5 w-5 text-lime-laser" />
              <span>Transaksi Aman &amp; Bergaransi</span>
            </div>
          </div>
        </div>

        {/* Right Interactive Responsive Device Preview */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl border border-navy/20 bg-navy p-4 shadow-2xl shadow-navy/30 sm:p-6">
            {/* Switcher Header */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-cornflower/25 pb-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-lime-laser">
                  Simulasi Responsif Real-Time
                </span>
                <p className="text-xs text-cornflower">
                  Uji tampilan hasil kerja di Laptop vs Ponsel
                </p>
              </div>
              <div className="inline-flex rounded-xl bg-cornflower/15 p-1">
                <button
                  type="button"
                  onClick={() => setPreviewDevice('desktop')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    previewDevice === 'desktop'
                      ? 'bg-lime-laser text-navy shadow-sm'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Laptop className="h-3.5 w-3.5" />
                  <span>Laptop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDevice('mobile')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    previewDevice === 'mobile'
                      ? 'bg-lime-laser text-navy shadow-sm'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>Ponsel</span>
                </button>
              </div>
            </div>

            {/* Preview Frame */}
            <div className="flex min-h-[300px] items-center justify-center rounded-2xl bg-cornflower p-4">
              {previewDevice === 'desktop' ? (
                <div className="w-full overflow-hidden rounded-xl border border-navy/20 bg-white shadow-md transition-all">
                  <div className="flex items-center gap-1.5 border-b border-navy/10 bg-navy px-3 py-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-cornflower" />
                    <span className="h-2.5 w-2.5 rounded-full bg-lime-laser" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/70" />
                    <div className="ml-2 flex-1 rounded-md bg-white/10 px-2.5 py-0.5 text-[10px] text-cornflower">
                      https://tokoanda.com
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="h-3 w-20 rounded bg-navy" />
                      <div className="flex gap-2">
                        <div className="h-2 w-10 rounded bg-cornflower/40" />
                        <div className="h-2 w-10 rounded bg-cornflower/40" />
                        <div className="h-4 w-16 rounded-full bg-lime-laser" />
                      </div>
                    </div>
                    <div className="mt-4 grid grid-cols-12 items-center gap-3 rounded-xl bg-navy p-4 text-white">
                      <div className="col-span-7 space-y-2">
                        <span className="inline-block rounded-full bg-lime-laser px-2 py-0.5 text-[10px] font-extrabold text-navy">
                          Koleksi Terbaru
                        </span>
                        <h3 className="text-sm font-bold leading-snug">
                          Tampilan Desktop Luas &amp; Konversi Tinggi
                        </h3>
                        <p className="text-[11px] text-cornflower">
                          Navigasi jelas, katalog produk rapi, checkout 2 klik.
                        </p>
                      </div>
                      <div className="col-span-5 grid grid-cols-2 gap-1.5">
                        <div className="h-14 rounded-lg bg-cornflower/40" />
                        <div className="h-14 rounded-lg bg-cornflower/60" />
                        <div className="h-14 rounded-lg bg-cornflower/60" />
                        <div className="h-14 rounded-lg bg-lime-laser/80" />
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2.5">
                      {[1, 2, 3].map((box) => (
                        <div key={box} className="rounded-lg border border-cornflower/30 bg-cornflower/10 p-2.5">
                          <div className="h-10 rounded bg-cornflower/35" />
                          <div className="mt-2 h-2 w-3/4 rounded bg-navy/70" />
                          <div className="mt-1 h-2 w-1/2 rounded bg-navy/40" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-[210px] overflow-hidden rounded-[28px] border-4 border-navy bg-white shadow-lg transition-all">
                  <div className="mx-auto mt-1.5 h-3 w-16 rounded-full bg-navy" />
                  <div className="p-3">
                    <div className="flex items-center justify-between">
                      <div className="h-2.5 w-14 rounded bg-navy" />
                      <div className="flex h-5 w-5 flex-col items-center justify-center gap-0.5 rounded-md bg-cornflower/20">
                        <span className="h-0.5 w-3 bg-navy" />
                        <span className="h-0.5 w-3 bg-navy" />
                      </div>
                    </div>
                    <div className="mt-3 rounded-xl bg-navy p-3 text-white">
                      <span className="text-[9px] font-bold uppercase text-lime-laser">
                        Mobile-First UI
                      </span>
                      <h3 className="mt-1 text-xs font-bold leading-tight">
                        Nyaman Digulir Satu Tangan
                      </h3>
                      <div className="mt-2 inline-block rounded-lg bg-lime-laser px-2.5 py-1 text-[10px] font-extrabold text-navy">
                        Pesan Sekarang
                      </div>
                    </div>
                    <div className="mt-2.5 space-y-2">
                      <div className="flex items-center gap-2 rounded-lg border border-cornflower/30 bg-cornflower/10 p-2">
                        <div className="h-8 w-8 shrink-0 rounded bg-cornflower/40" />
                        <div className="flex-1 space-y-1">
                          <div className="h-2 w-3/4 rounded bg-navy/75" />
                          <div className="h-1.5 w-1/2 rounded bg-cornflower" />
                        </div>
                      </div>
                      <div className="flex items-center gap-2 rounded-lg border border-cornflower/30 bg-cornflower/10 p-2">
                        <div className="h-8 w-8 shrink-0 rounded bg-navy/20" />
                        <div className="flex-1 space-y-1">
                          <div className="h-2 w-2/3 rounded bg-navy/75" />
                          <div className="h-1.5 w-1/3 rounded bg-cornflower" />
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-center rounded-lg bg-lime-laser py-1.5 text-[10px] font-extrabold text-navy">
                      Chat WhatsApp Cepat
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
