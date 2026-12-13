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
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100/80 pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Subtle decorative glow */}
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-emerald-100/60 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-bold text-blue-700">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Spesialis Website Bisnis & Toko Online Modern</span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
            Website Bisnis Profesional,{' '}
            <span className="text-blue-600">Responsif di Ponsel & Laptop</span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Tingkatkan omzet dan kepercayaan pelanggan dengan website berdesain modern, harga paket
            transparan tanpa biaya tersembunyi, serta dukungan konsultasi WhatsApp langsung bersama
            developer.
          </p>

          {/* Key Guarantees */}
          <div className="mt-6 grid grid-cols-1 gap-2.5 text-sm font-medium text-slate-700 sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>Gratis Domain & SSL Tahun Pertama</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>Tampil Sempurna di HP & Desktop</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>Selesai Mulai 3 Hari Kerja</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>Garansi Perbaikan 6 Bulan</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#paket"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700"
            >
              <span>Lihat Daftar Paket Transparan</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={waConsultLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600 bg-white px-6 py-3.5 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Konsultasi Gratis via WhatsApp</span>
            </a>
          </div>

          {/* Social Proof Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-slate-200 pt-6 text-xs text-slate-600">
            <div>
              <span className="block text-xl font-extrabold text-slate-900">180+</span>
              Website Bisnis Tayang
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div>
              <span className="block text-xl font-extrabold text-slate-900">4.9 / 5</span>
              Kepuasan Klien UMKM & Korporat
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div className="flex items-center gap-1.5 font-semibold text-slate-700">
              <ShieldCheck className="h-5 w-5 text-blue-600" />
              <span>Transaksi Aman & Bergaransi</span>
            </div>
          </div>
        </div>

        {/* Right Interactive Responsive Device Preview */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/60 sm:p-6">
            {/* Switcher Header */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  Simulasi Responsif Real-Time
                </span>
                <p className="text-xs text-slate-500">
                  Uji tampilan hasil kerja di Laptop vs Ponsel
                </p>
              </div>
              <div className="inline-flex rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setPreviewDevice('desktop')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    previewDevice === 'desktop'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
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
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>Ponsel</span>
                </button>
              </div>
            </div>

            {/* Preview Frame */}
            <div className="flex min-h-[300px] items-center justify-center rounded-2xl bg-slate-100 p-4">
              {previewDevice === 'desktop' ? (
                <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md transition-all">
                  <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-3 py-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <div className="ml-2 flex-1 rounded-md bg-white px-2.5 py-0.5 text-[10px] text-slate-400 border border-slate-200">
                      https://tokoanda.com
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="h-3 w-20 rounded bg-slate-900" />
                      <div className="flex gap-2">
                        <div className="h-2 w-10 rounded bg-slate-200" />
                        <div className="h-2 w-10 rounded bg-slate-200" />
                        <div className="h-4 w-16 rounded-full bg-blue-600" />
                      </div>
                    </div>
                    <div className="mt-4 grid grid-cols-12 gap-3 items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white">
                      <div className="col-span-7 space-y-2">
                        <span className="inline-block rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold">
                          Koleksi Terbaru
                        </span>
                        <h3 className="text-sm font-bold leading-snug">
                          Tampilan Desktop Luas & Konversi Tinggi
                        </h3>
                        <p className="text-[11px] text-blue-100">
                          Navigasi jelas, katalog produk rapi, checkout 2 klik.
                        </p>
                      </div>
                      <div className="col-span-5 grid grid-cols-2 gap-1.5">
                        <div className="h-14 rounded-lg bg-white/20" />
                        <div className="h-14 rounded-lg bg-white/30" />
                        <div className="h-14 rounded-lg bg-white/30" />
                        <div className="h-14 rounded-lg bg-white/20" />
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2.5">
                      {[1, 2, 3].map((box) => (
                        <div key={box} className="rounded-lg border border-slate-100 bg-slate-50 p-2.5">
                          <div className="h-10 rounded bg-slate-200/80" />
                          <div className="mt-2 h-2 w-3/4 rounded bg-slate-300" />
                          <div className="mt-1 h-2 w-1/2 rounded bg-blue-500/70" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-[210px] overflow-hidden rounded-[28px] border-4 border-slate-900 bg-white shadow-lg transition-all">
                  <div className="mx-auto mt-1.5 h-3 w-16 rounded-full bg-slate-900" />
                  <div className="p-3">
                    <div className="flex items-center justify-between">
                      <div className="h-2.5 w-14 rounded bg-slate-900" />
                      <div className="h-5 w-5 rounded-md bg-slate-100 flex flex-col items-center justify-center gap-0.5">
                        <span className="h-0.5 w-3 bg-slate-700" />
                        <span className="h-0.5 w-3 bg-slate-700" />
                      </div>
                    </div>
                    <div className="mt-3 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 p-3 text-white">
                      <span className="text-[9px] font-semibold uppercase text-blue-100">
                        Mobile-First UI
                      </span>
                      <h3 className="mt-1 text-xs font-bold leading-tight">
                        Nyaman Digulir Satu Tangan
                      </h3>
                      <div className="mt-2 inline-block rounded-lg bg-white px-2.5 py-1 text-[10px] font-bold text-blue-600">
                        Pesan Sekarang
                      </div>
                    </div>
                    <div className="mt-2.5 space-y-2">
                      <div className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50 p-2">
                        <div className="h-8 w-8 shrink-0 rounded bg-blue-100" />
                        <div className="flex-1 space-y-1">
                          <div className="h-2 w-3/4 rounded bg-slate-300" />
                          <div className="h-1.5 w-1/2 rounded bg-emerald-500" />
                        </div>
                      </div>
                      <div className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50 p-2">
                        <div className="h-8 w-8 shrink-0 rounded bg-emerald-100" />
                        <div className="flex-1 space-y-1">
                          <div className="h-2 w-2/3 rounded bg-slate-300" />
                          <div className="h-1.5 w-1/3 rounded bg-blue-500" />
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-center rounded-lg bg-emerald-600 py-1.5 text-[10px] font-bold text-white">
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
