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
    <section id="paket" className="border-t border-navy/15 bg-cornflower py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-navy px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-lime-laser">
            Daftar Paket Transparan
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Pilih Paket Jelas, Tanpa Biaya Tersembunyi
          </h2>
          <p className="mt-3 text-sm font-medium leading-relaxed text-navy/85 sm:text-base">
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
                className={`relative flex flex-col justify-between rounded-3xl border p-6 text-white transition ${
                  isSelected
                    ? 'border-lime-laser bg-navy ring-4 ring-lime-laser/40 shadow-2xl shadow-navy/30'
                    : pkg.popular
                    ? 'border-cornflower/50 bg-navy shadow-xl shadow-navy/25'
                    : 'border-cornflower/30 bg-navy hover:border-lime-laser/70'
                }`}
              >
                <div>
                  {/* Top Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-extrabold ${
                        isSelected || pkg.popular
                          ? 'bg-lime-laser text-navy'
                          : 'bg-cornflower/25 text-white'
                      }`}
                    >
                      {isSelected ? '✓ Paket Dipilih' : pkg.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-cornflower">
                      <Clock className="h-3.5 w-3.5 text-lime-laser" />
                      {pkg.duration}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold text-white">{pkg.name}</h3>
                  <p className="mt-1.5 min-h-[40px] text-xs leading-relaxed text-cornflower">
                    {pkg.tagline}
                  </p>

                  {/* Pricing */}
                  <div className="mt-5 border-b border-cornflower/20 pb-5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-cornflower/70 line-through">
                        {formatRupiah(pkg.originalPrice)}
                      </span>
                      <span className="rounded bg-lime-laser/20 px-1.5 py-0.5 text-[10px] font-bold text-lime-laser">
                        Hemat {formatRupiah(pkg.originalPrice - pkg.price)}
                      </span>
                    </div>
                    <div className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                      {formatRupiah(pkg.price)}
                    </div>
                    <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-lime-laser">
                      <RefreshCw className="h-3 w-3" />
                      <span>{pkg.revisions}</span>
                    </div>
                  </div>

                  {/* Deliverables */}
                  <ul className="mt-5 space-y-2.5">
                    {pkg.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-white/90">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime-laser" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Transparency Info */}
                  <div className="mt-5 rounded-xl border border-cornflower/25 bg-cornflower/10 p-3 text-[11px] leading-relaxed text-cornflower">
                    <div className="mb-1 flex items-center gap-1.5 font-bold text-white">
                      <Info className="h-3.5 w-3.5 text-lime-laser" />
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
                    className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-extrabold transition cursor-pointer ${
                      isSelected
                        ? 'bg-lime-laser text-navy shadow-sm hover:brightness-95'
                        : 'bg-cornflower text-navy hover:bg-lime-laser'
                    }`}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>{isSelected ? 'Lanjut ke Formulir Order' : 'Pilih Paket Ini'}</span>
                  </button>

                  <a
                    href={waPackageLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-cornflower/40 bg-transparent px-4 py-2.5 text-xs font-bold text-white transition hover:border-lime-laser hover:text-lime-laser"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-lime-laser" />
                    <span>Tanya Paket via WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add-on Configurator / Kalkulator Transparan */}
        <div className="mt-14 rounded-3xl border border-cornflower/30 bg-navy p-6 text-white shadow-xl shadow-navy/25 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-wider text-lime-laser">
                Fitur Tambahan Opsional (Add-On)
              </span>
              <h3 className="mt-1 text-xl font-extrabold text-white">
                Sesuaikan Kebutuhan &amp; Hitung Total Biaya Secara Transparan
              </h3>
              <p className="mt-1.5 text-xs text-cornflower sm:text-sm">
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
                          ? 'border-lime-laser bg-cornflower/20 shadow-sm'
                          : 'border-cornflower/25 bg-cornflower/10 hover:border-cornflower/60'
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                          checked
                            ? 'border-lime-laser bg-lime-laser text-navy'
                            : 'border-cornflower/50 bg-transparent text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-white">{addon.name}</span>
                        </div>
                        <p className="mt-1 text-[11px] leading-snug text-cornflower">
                          {addon.description}
                        </p>
                        <span className="mt-2 inline-block text-xs font-extrabold text-lime-laser">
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
              <div className="rounded-2xl border border-navy/20 bg-cornflower p-6 text-navy shadow-md">
                <div className="flex items-center justify-between border-b border-navy/20 pb-4">
                  <span className="text-sm font-extrabold text-navy">
                    Rincian Estimasi Pesanan
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-navy px-2.5 py-1 text-[11px] font-bold text-lime-laser">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Harga Pasti
                  </span>
                </div>

                <div className="mt-4 space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-extrabold text-navy">{activePackage.name}</span>
                      <span className="block text-[11px] font-medium text-navy/75">
                        Estimasi selesai {activePackage.duration}
                      </span>
                    </div>
                    <span className="font-extrabold text-navy">
                      {formatRupiah(activePackage.price)}
                    </span>
                  </div>

                  {selectedAddonIds.length > 0 ? (
                    <div className="space-y-2 border-t border-dashed border-navy/25 pt-3">
                      <span className="block text-[11px] font-bold text-navy/80">
                        Add-On Terpilih:
                      </span>
                      {selectedAddonIds.map((id) => {
                        const addon = ADDONS.find((a) => a.id === id);
                        if (!addon) return null;
                        return (
                          <div key={id} className="flex items-center justify-between font-semibold text-navy">
                            <span className="flex items-center gap-1">
                              <Plus className="h-3 w-3" />
                              {addon.name}
                            </span>
                            <span>{formatRupiah(addon.price)}</span>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="border-t border-dashed border-navy/25 pt-3 text-[11px] font-medium text-navy/75">
                      Belum ada add-on tambahan yang dipilih (opsional).
                    </div>
                  )}

                  <div className="flex items-center justify-between border-t border-navy/25 pt-4">
                    <span className="text-sm font-extrabold text-navy">Total Investasi</span>
                    <span className="rounded-lg bg-navy px-2.5 py-1 text-lg font-extrabold text-lime-laser">
                      {formatRupiah(totalPrice)}
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-navy/85">
                    Dapat dibayar bertahap: DP 50% ({formatRupiah(Math.round(totalPrice / 2))}) di
                    awal, pelunasan 50% setelah website siap tayang.
                  </p>
                </div>

                <a
                  href="#pemesanan"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-lime-laser px-5 py-3 text-xs font-extrabold text-navy shadow-sm transition hover:brightness-95"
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
