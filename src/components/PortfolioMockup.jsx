import React from 'react';
import { Coffee, Building2, Stethoscope, GraduationCap, ShoppingCart, Calendar, Star } from 'lucide-react';

export default function PortfolioMockup({ projectId, mode = 'card' }) {
  if (mode === 'mobile') {
    return (
      <div className="mx-auto w-[215px] overflow-hidden rounded-[26px] border-4 border-slate-900 bg-white shadow-xl">
        <div className="mx-auto mt-1.5 h-2.5 w-14 rounded-full bg-slate-900" />
        <div className="p-3 text-left">
          {projectId === 'kopi-nusantara' && (
            <>
              <div className="flex items-center justify-between border-b border-amber-100 pb-2">
                <span className="text-[11px] font-extrabold text-amber-950">KopiNusantara</span>
                <ShoppingCart className="h-3.5 w-3.5 text-amber-800" />
              </div>
              <div className="mt-2.5 rounded-xl bg-gradient-to-br from-amber-900 to-stone-800 p-3 text-white">
                <span className="text-[9px] uppercase tracking-wider text-amber-200">Single Origin</span>
                <p className="mt-0.5 text-xs font-bold">Arabika Gayo Aceh</p>
                <p className="mt-1 text-[10px] text-amber-100">Rp 115.000 / 250g</p>
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-amber-50 p-2">
                  <div className="h-6 w-6 rounded bg-amber-200 flex items-center justify-center">
                    <Coffee className="h-3.5 w-3.5 text-amber-900" />
                  </div>
                  <p className="mt-1 text-[10px] font-bold text-slate-800">Toraja</p>
                  <p className="text-[9px] text-amber-800">Rp 125rb</p>
                </div>
                <div className="rounded-lg bg-amber-50 p-2">
                  <div className="h-6 w-6 rounded bg-amber-200 flex items-center justify-center">
                    <Coffee className="h-3.5 w-3.5 text-amber-900" />
                  </div>
                  <p className="mt-1 text-[10px] font-bold text-slate-800">Flores</p>
                  <p className="text-[9px] text-amber-800">Rp 110rb</p>
                </div>
              </div>
              <div className="mt-2.5 rounded-lg bg-amber-800 py-1.5 text-center text-[10px] font-bold text-white">
                Checkout QRIS Instan
              </div>
            </>
          )}

          {projectId === 'arsiteka-studio' && (
            <>
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-[11px] font-extrabold tracking-tight text-slate-900">ARSITEKA</span>
                <Building2 className="h-3.5 w-3.5 text-slate-700" />
              </div>
              <div className="mt-2.5 rounded-xl bg-slate-900 p-3 text-white">
                <span className="text-[9px] text-amber-300">Desain & Bangun</span>
                <p className="mt-0.5 text-xs font-bold leading-snug">Hunian Tropis Minimalis</p>
              </div>
              <div className="mt-2.5 space-y-1.5">
                <div className="rounded-lg border border-slate-200 p-2">
                  <p className="text-[10px] font-bold text-slate-800">Villa Ubud 240m²</p>
                  <p className="text-[9px] text-slate-500">Selesai 2026 • Bali</p>
                </div>
                <div className="rounded-lg border border-slate-200 p-2">
                  <p className="text-[10px] font-bold text-slate-800">Rumah Menteng</p>
                  <p className="text-[9px] text-slate-500">Renovasi Fasad Modern</p>
                </div>
              </div>
              <div className="mt-2.5 rounded-lg bg-slate-900 py-1.5 text-center text-[10px] font-bold text-white">
                Hitung Estimasi RAB
              </div>
            </>
          )}

          {projectId === 'klinik-sehat' && (
            <>
              <div className="flex items-center justify-between border-b border-emerald-100 pb-2">
                <span className="text-[11px] font-extrabold text-emerald-800">Klinik Prima</span>
                <Stethoscope className="h-3.5 w-3.5 text-emerald-700" />
              </div>
              <div className="mt-2.5 rounded-xl bg-emerald-700 p-3 text-white">
                <span className="text-[9px] text-emerald-100">Booking Online</span>
                <p className="mt-0.5 text-xs font-bold">Pilih Dokter & Jam</p>
              </div>
              <div className="mt-2.5 space-y-1.5">
                <div className="flex items-center justify-between rounded-lg bg-emerald-50 p-2">
                  <div>
                    <p className="text-[10px] font-bold text-slate-800">drg. Nadia, Sp.KG</p>
                    <p className="text-[9px] text-emerald-700">Tersedia 14:00 WIB</p>
                  </div>
                  <Calendar className="h-3.5 w-3.5 text-emerald-700" />
                </div>
                <div className="flex items-center justify-between rounded-lg bg-slate-50 p-2">
                  <div>
                    <p className="text-[10px] font-bold text-slate-800">Scaling & Bleaching</p>
                    <p className="text-[9px] text-slate-500">Promo Paket Hemat</p>
                  </div>
                </div>
              </div>
              <div className="mt-2.5 rounded-lg bg-emerald-600 py-1.5 text-center text-[10px] font-bold text-white">
                Konfirmasi Jadwal WA
              </div>
            </>
          )}

          {projectId === 'kelas-bisnis' && (
            <>
              <div className="flex items-center justify-between border-b border-blue-100 pb-2">
                <span className="text-[11px] font-extrabold text-blue-700">KelasBisnis.id</span>
                <GraduationCap className="h-3.5 w-3.5 text-blue-600" />
              </div>
              <div className="mt-2.5 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 p-3 text-white">
                <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[8px] font-extrabold text-slate-900">
                  BATCH 14
                </span>
                <p className="mt-1 text-xs font-bold leading-snug">Bootcamp Digital Marketing</p>
              </div>
              <div className="mt-2.5 rounded-lg border border-blue-100 bg-blue-50/70 p-2.5">
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="h-3 w-3 fill-current" />
                  <span className="text-[10px] font-bold text-slate-800">4.9 (2.400 Alumni)</span>
                </div>
                <p className="mt-1 text-[10px] font-extrabold text-blue-700">Rp 299.000</p>
              </div>
              <div className="mt-2.5 rounded-lg bg-blue-600 py-1.5 text-center text-[10px] font-bold text-white">
                Daftar Sekarang
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  // Desktop / Card Mockup
  return (
    <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* Browser Top Chrome */}
      <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-rose-400" />
        <span className="h-2 w-2 rounded-full bg-amber-400" />
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        <div className="ml-2 flex-1 rounded bg-white px-2 py-0.5 text-[10px] text-slate-400 border border-slate-200 truncate">
          {projectId === 'kopi-nusantara' && 'kopinusantara.co.id'}
          {projectId === 'arsiteka-studio' && 'arsitekastudio.id'}
          {projectId === 'klinik-sehat' && 'kliniksehatprima.id'}
          {projectId === 'kelas-bisnis' && 'kelasbisnis.id'}
        </div>
      </div>

      {/* Desktop Body */}
      {projectId === 'kopi-nusantara' && (
        <div className="p-3.5 text-left">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 font-extrabold text-xs text-amber-950">
              <Coffee className="h-3.5 w-3.5 text-amber-700" />
              <span>Kopi Nusantara</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-bold text-amber-900">
                Keranjang (2)
              </span>
            </div>
          </div>
          <div className="mt-2.5 rounded-lg bg-gradient-to-r from-amber-900 to-stone-800 p-3 text-white">
            <span className="text-[9px] uppercase tracking-wider text-amber-200">Roastery E-Commerce</span>
            <p className="text-xs font-bold">Biji Kopi Nusantara Pilihan Terbaik</p>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {['Gayo 115rb', 'Toraja 125rb', 'Flores 110rb'].map((item) => (
              <div key={item} className="rounded-md border border-amber-100 bg-amber-50/50 p-2">
                <div className="h-5 rounded bg-amber-200/70" />
                <p className="mt-1.5 text-[9px] font-bold text-slate-800 truncate">{item}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {projectId === 'arsiteka-studio' && (
        <div className="p-3.5 text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold tracking-widest text-slate-900">ARSITEKA</span>
            <div className="flex gap-2 text-[9px] font-semibold text-slate-500">
              <span>Proyek</span>
              <span>Estimasi</span>
              <span className="text-blue-700">Kontak</span>
            </div>
          </div>
          <div className="mt-2.5 grid grid-cols-12 gap-2 rounded-lg bg-slate-900 p-3 text-white">
            <div className="col-span-7">
              <span className="text-[9px] text-amber-300">Arsitektur & Interior</span>
              <p className="mt-0.5 text-xs font-bold leading-snug">Ruang Modern Berkarakter Tropis</p>
            </div>
            <div className="col-span-5 rounded bg-slate-700/80" />
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <div className="rounded-md border border-slate-200 p-2">
              <p className="text-[9px] font-bold text-slate-800">Villa Ubud Bali</p>
              <p className="text-[8px] text-slate-500">Residensial • 240 m²</p>
            </div>
            <div className="rounded-md border border-slate-200 p-2">
              <p className="text-[9px] font-bold text-slate-800">Kantor Kreatif SCBD</p>
              <p className="text-[8px] text-slate-500">Komersial • 410 m²</p>
            </div>
          </div>
        </div>
      )}

      {projectId === 'klinik-sehat' && (
        <div className="p-3.5 text-left">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-800">
              <Stethoscope className="h-3.5 w-3.5" />
              <span>Klinik Prima</span>
            </div>
            <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[9px] font-bold text-white">
              Booking Jadwal
            </span>
          </div>
          <div className="mt-2.5 rounded-lg bg-gradient-to-r from-emerald-700 to-teal-700 p-3 text-white">
            <span className="text-[9px] text-emerald-100">Sistem Reservasi Klinik</span>
            <p className="text-xs font-bold">Perawatan Gigi Nyaman Tanpa Antre</p>
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <div className="rounded-md border border-emerald-100 bg-emerald-50/60 p-2">
              <p className="text-[9px] font-bold text-emerald-900">drg. Nadia, Sp.KG</p>
              <p className="text-[8px] text-emerald-700">Slot Tersedia: 14.00</p>
            </div>
            <div className="rounded-md border border-emerald-100 bg-emerald-50/60 p-2">
              <p className="text-[9px] font-bold text-emerald-900">drg. Dimas Pratama</p>
              <p className="text-[8px] text-emerald-700">Slot Tersedia: 16.30</p>
            </div>
          </div>
        </div>
      )}

      {projectId === 'kelas-bisnis' && (
        <div className="p-3.5 text-left">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-blue-700">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>KelasBisnis.id</span>
            </div>
            <span className="rounded bg-blue-600 px-2 py-0.5 text-[9px] font-bold text-white">
              Daftar Batch 14
            </span>
          </div>
          <div className="mt-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-700 p-3 text-white">
            <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[8px] font-extrabold text-slate-900">
              PROMO TERBATAS
            </span>
            <p className="mt-1 text-xs font-bold">Kuasai Digital Marketing untuk UMKM</p>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-md bg-blue-50 p-1.5">
              <p className="text-[10px] font-extrabold text-blue-700">2.400+</p>
              <p className="text-[8px] text-slate-600">Alumni</p>
            </div>
            <div className="rounded-md bg-blue-50 p-1.5">
              <p className="text-[10px] font-extrabold text-blue-700">6.8%</p>
              <p className="text-[8px] text-slate-600">Konversi</p>
            </div>
            <div className="rounded-md bg-blue-50 p-1.5">
              <p className="text-[10px] font-extrabold text-blue-700">99/100</p>
              <p className="text-[8px] text-slate-600">Mobile Speed</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
