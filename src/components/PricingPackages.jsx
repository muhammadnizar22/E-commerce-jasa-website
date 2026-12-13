import React from 'react';
import {
  Check,
  Clock,
  Info,
  MessageCircle,
  Plus,
  RefreshCw,
  ShoppingBag,
  ShieldCheck,
} from 'lucide-react';
import { ADDONS, PACKAGES } from '../data/servicesData';
import { buildWhatsAppLink, formatRupiah } from '../utils/formatters';

export default function PricingPackages({
  selectedPackageId,
  onSelectPackage,
  selectedAddonIds,
  onToggleAddon,
  totalPrice,
}) {
  const activePackage = PACKAGES.find((p) => p.id === selectedPackageId) || PACKAGES[1];

  return (
    <section id="paket" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Daftar Paket Transparan
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Pilih Paket Jelas, Tanpa Biaya Tersembunyi
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Semua harga di bawah sudah termasuk domain, hosting, sertifikat SSL, dan desain
            responsif di ponsel maupun laptop. Pilih paket untuk langsung masuk ke keranjang
            pemesanan.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((pkg) => {
            const isSelected = pkg.id === selectedPackageId;
            const waPackageLink = buildWhatsAppLink(
              `Halo Flawless Solution, saya tertarik konsultasi mengenai paket *${pkg.name}* (${formatRupiah(
                pkg.price
              )}).`
            );

            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-3xl border p-6 transition ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/30 ring-2 ring-blue-600/20 shadow-xl shadow-blue-100/60'
                    : pkg.popular
                    ? 'border-slate-300 bg-white shadow-lg shadow-slate-200/50'
                    : 'border-slate-200 bg-white hover:border-blue-300 hover:shadow-md'
                }`}
              >
                <div>
                  {/* Top Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                        pkg.popular
                          ? 'bg-blue-600 text-white'
                          : isSelected
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {isSelected ? '✓ Paket Dipilih' : pkg.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {pkg.duration}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold text-slate-900">{pkg.name}</h3>
                  <p className="mt-1.5 min-h-[40px] text-xs leading-relaxed text-slate-600">
                    {pkg.tagline}
                  </p>

                  {/* Pricing */}
                  <div className="mt-5 border-b border-slate-100 pb-5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-slate-400 line-through">
                        {formatRupiah(pkg.originalPrice)}
                      </span>
                      <span className="rounded bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold text-rose-600">
                        Hemat {formatRupiah(pkg.originalPrice - pkg.price)}
                      </span>
                    </div>
                    <div className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                      {formatRupiah(pkg.price)}
                    </div>
                    <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                      <RefreshCw className="h-3 w-3" />
                      <span>{pkg.revisions}</span>
                    </div>
                  </div>

                  {/* Deliverables */}
                  <ul className="mt-5 space-y-2.5">
                    {pkg.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Transparency Info */}
                  <div className="mt-5 rounded-xl bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-600 border border-slate-100">
                    <div className="flex items-center gap-1.5 font-bold text-slate-800 mb-1">
                      <Info className="h-3.5 w-3.5 text-blue-600" />
                      <span>Transparansi Biaya</span>
                    </div>
                    {pkg.transparencyNote}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectPackage(pkg.id);
                      const el = document.getElementById('pemesanan');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition cursor-pointer ${
                      isSelected
                        ? 'bg-blue-600 text-white shadow-sm hover:bg-blue-700'
                        : 'bg-slate-900 text-white hover:bg-blue-600'
                    }`}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>{isSelected ? 'Lanjut ke Formulir Order' : 'Pilih Paket Ini'}</span>
                  </button>

                  <a
                    href={waPackageLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Tanya Paket via WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add-on Configurator / Kalkulator Transparan */}
        <div className="mt-14 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Fitur Tambahan Opsional (Add-On)
              </span>
              <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                Sesuaikan Kebutuhan & Hitung Total Biaya Secara Transparan
              </h3>
              <p className="mt-1.5 text-xs text-slate-600 sm:text-sm">
                Klik fitur tambahan di bawah jika Anda membutuhkannya. Estimasi harga akan
                otomatis masuk ke formulir pemesanan.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ADDONS.map((addon) => {
                  const checked = selectedAddonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => onToggleAddon(addon.id)}
                      className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition cursor-pointer ${
                        checked
                          ? 'border-blue-600 bg-blue-50/70 shadow-sm'
                          : 'border-slate-200 bg-white hover:border-blue-300'
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                          checked
                            ? 'border-blue-600 bg-blue-600 text-white'
                            : 'border-slate-300 bg-white text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-900">{addon.name}</span>
                        </div>
                        <p className="mt-1 text-[11px] leading-snug text-slate-500">
                          {addon.description}
                        </p>
                        <span className="mt-2 inline-block text-xs font-extrabold text-blue-600">
                          + {formatRupiah(addon.price)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Estimator Summary Box */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <span className="text-sm font-extrabold text-slate-900">
                    Rincian Estimasi Pesanan
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Harga Pasti
                  </span>
                </div>

                <div className="mt-4 space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-slate-900">{activePackage.name}</span>
                      <span className="block text-[11px] text-slate-500">
                        Estimasi selesai {activePackage.duration}
                      </span>
                    </div>
                    <span className="font-bold text-slate-900">
                      {formatRupiah(activePackage.price)}
                    </span>
                  </div>

                  {selectedAddonIds.length > 0 ? (
                    <div className="space-y-2 border-t border-dashed border-slate-200 pt-3">
                      <span className="block text-[11px] font-semibold text-slate-500">
                        Add-On Terpilih:
                      </span>
                      {selectedAddonIds.map((id) => {
                        const addon = ADDONS.find((a) => a.id === id);
                        if (!addon) return null;
                        return (
                          <div key={id} className="flex items-center justify-between text-slate-700">
                            <span className="flex items-center gap-1">
                              <Plus className="h-3 w-3 text-blue-600" />
                              {addon.name}
                            </span>
                            <span className="font-semibold">{formatRupiah(addon.price)}</span>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="border-t border-dashed border-slate-200 pt-3 text-[11px] text-slate-500">
                      Belum ada add-on tambahan yang dipilih (opsional).
                    </div>
                  )}

                  <div className="flex items-center justify-between border-t border-slate-200 pt-4">
                    <span className="text-sm font-bold text-slate-900">Total Investasi</span>
                    <span className="text-xl font-extrabold text-blue-600">
                      {formatRupiah(totalPrice)}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Dapat dibayar bertahap: DP 50% ({formatRupiah(Math.round(totalPrice / 2))}) di
                    awal, pelunasan 50% setelah website siap tayang.
                  </p>
                </div>

                <a
                  href="#pemesanan"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
                >
                  <span>Isi Formulir Pemesanan</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
