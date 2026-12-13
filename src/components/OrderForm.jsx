import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  FileCheck2,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { ADDONS, PACKAGES } from '../data/servicesData';
import { buildWhatsAppLink, formatRupiah, generateInvoiceCode } from '../utils/formatters';

const PAYMENT_OPTIONS = [
  { id: 'dp-50', label: 'DP 50% di Awal (Pelunasan Setelah Jadi)' },
  { id: 'full-100', label: 'Bayar Lunas 100% (Prioritas Antrean)' },
];

export default function OrderForm({
  selectedPackageId,
  onSelectPackage,
  selectedAddonIds,
  onToggleAddon,
  totalPrice,
}) {
  const [formData, setFormData] = useState({
    fullName: '',
    whatsapp: '',
    email: '',
    businessName: '',
    domainIdea: '',
    paymentTerm: 'dp-50',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedOrder, setSubmittedOrder] = useState(null);
  const [copied, setCopied] = useState(false);

  const selectedPackage = PACKAGES.find((p) => p.id === selectedPackageId) || PACKAGES[1];
  const selectedAddons = ADDONS.filter((a) => selectedAddonIds.includes(a.id));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) nextErrors.fullName = 'Nama lengkap wajib diisi.';
    if (!formData.whatsapp.trim() || formData.whatsapp.replace(/\D/g, '').length < 9) {
      nextErrors.whatsapp = 'Masukkan nomor WhatsApp aktif yang valid.';
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      nextErrors.email = 'Masukkan alamat email yang valid.';
    }
    if (!formData.businessName.trim()) {
      nextErrors.businessName = 'Nama usaha atau brand wajib diisi.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const invoiceCode = generateInvoiceCode();
    const payableNow =
      formData.paymentTerm === 'dp-50' ? Math.round(totalPrice / 2) : totalPrice;

    const orderPayload = {
      invoiceCode,
      ...formData,
      packageObj: selectedPackage,
      addons: selectedAddons,
      totalPrice,
      payableNow,
      createdAt: new Date().toLocaleString('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    setSubmittedOrder(orderPayload);
  };

  const buildOrderMessage = (order) => {
    const addonList =
      order.addons.length > 0
        ? order.addons.map((a) => `- ${a.name} (${formatRupiah(a.price)})`).join('\n')
        : '- Tidak ada add-on tambahan';

    return [
      `Halo Flawless Solution, saya ingin konfirmasi pemesanan website:`,
      ``,
      `*Kode Order:* ${order.invoiceCode}`,
      `*Nama:* ${order.fullName}`,
      `*Usaha/Brand:* ${order.businessName}`,
      `*No. WA:* ${order.whatsapp}`,
      `*Email:* ${order.email}`,
      `*Rencana Domain:* ${order.domainIdea || 'Belum ditentukan'}`,
      ``,
      `*Paket:* ${order.packageObj.name} (${formatRupiah(order.packageObj.price)})`,
      `*Add-on:*`,
      addonList,
      ``,
      `*Total Biaya:* ${formatRupiah(order.totalPrice)}`,
      `*Skema Bayar:* ${
        order.paymentTerm === 'dp-50' ? 'DP 50%' : 'Lunas 100%'
      } (${formatRupiah(order.payableNow)})`,
      `*Catatan Kebutuhan:* ${order.notes || '-'}`,
    ].join('\n');
  };

  const handleCopySummary = async () => {
    if (!submittedOrder) return;
    try {
      await navigator.clipboard.writeText(buildOrderMessage(submittedOrder));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard permission blocked
    }
  };

  const payableAmount =
    formData.paymentTerm === 'dp-50' ? Math.round(totalPrice / 2) : totalPrice;

  return (
    <section id="pemesanan" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Formulir Pemesanan Online
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Mulai Pembuatan Website Anda Sekarang
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Lengkapi data di bawah ini untuk mendapatkan ringkasan invoice resmi dan langsung
            terhubung dengan tim teknis kami via WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Form or Success Receipt */}
          <div className="lg:col-span-7">
            {submittedOrder ? (
              <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-lg sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                      <FileCheck2 className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                        Pesanan Berhasil Dibuat
                      </span>
                      <h3 className="text-lg font-extrabold text-slate-900">
                        Invoice #{submittedOrder.invoiceCode}
                      </h3>
                    </div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    {submittedOrder.createdAt}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-12">
                  <div className="space-y-2.5 text-sm sm:col-span-8">
                    <p className="text-slate-600">
                      Terima kasih <strong className="text-slate-900">{submittedOrder.fullName}</strong>,
                      ringkasan pemesanan untuk <strong className="text-slate-900">{submittedOrder.businessName}</strong> sudah siap dikirim.
                    </p>
                    <div className="rounded-2xl bg-slate-50 p-4 text-xs space-y-1.5 border border-slate-100">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Paket:</span>
                        <span className="font-bold text-slate-900">{submittedOrder.packageObj.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Add-on:</span>
                        <span className="font-semibold text-slate-800">
                          {submittedOrder.addons.length > 0
                            ? `${submittedOrder.addons.length} fitur tambahan`
                            : 'Tidak ada'}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-slate-200 pt-2">
                        <span className="text-slate-600 font-semibold">Total Investasi:</span>
                        <span className="font-extrabold text-slate-900">
                          {formatRupiah(submittedOrder.totalPrice)}
                        </span>
                      </div>
                      <div className="flex justify-between text-blue-600">
                        <span className="font-semibold">
                          Tagihan Awal ({submittedOrder.paymentTerm === 'dp-50' ? 'DP 50%' : 'Lunas'}):
                        </span>
                        <span className="font-extrabold">
                          {formatRupiah(submittedOrder.payableNow)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Scannable QR Code for this Order */}
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:col-span-4">
                    <QRCodeSVG
                      value={buildWhatsAppLink(buildOrderMessage(submittedOrder))}
                      size={112}
                      level="M"
                      includeMargin={false}
                    />
                    <span className="mt-2 text-center text-[10px] font-bold text-slate-600">
                      Scan QR untuk kirim order dari HP
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppLink(buildOrderMessage(submittedOrder))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Kirim Order & Konsultasi via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <Copy className="h-4 w-4" />
                    <span>{copied ? 'Tersalin!' : 'Salin Ringkasan'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedOrder(null)}
                  className="mt-4 text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                >
                  ← Ubah data pemesanan atau buat order baru
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-bold text-slate-700">
                      Nama Lengkap <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Contoh: Budi Santoso"
                      className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 ${
                        errors.fullName
                          ? 'border-rose-400 focus:ring-rose-200'
                          : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>
                    )}
                  </div>

                  {/* WhatsApp */}
                  <div>
                    <label htmlFor="whatsapp" className="block text-xs font-bold text-slate-700">
                      Nomor WhatsApp Aktif <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="whatsapp"
                      name="whatsapp"
                      type="tel"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      placeholder="Contoh: 081234567890"
                      className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 ${
                        errors.whatsapp
                          ? 'border-rose-400 focus:ring-rose-200'
                          : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                      }`}
                    />
                    {errors.whatsapp && (
                      <p className="mt-1 text-xs text-rose-600">{errors.whatsapp}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-slate-700">
                      Alamat Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="nama@bisnisanda.com"
                      className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 ${
                        errors.email
                          ? 'border-rose-400 focus:ring-rose-200'
                          : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
                  </div>

                  {/* Business Name */}
                  <div>
                    <label
                      htmlFor="businessName"
                      className="block text-xs font-bold text-slate-700"
                    >
                      Nama Usaha / Brand <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="businessName"
                      name="businessName"
                      type="text"
                      value={formData.businessName}
                      onChange={handleChange}
                      placeholder="Contoh: Kopi Nusantara"
                      className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 ${
                        errors.businessName
                          ? 'border-rose-400 focus:ring-rose-200'
                          : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                      }`}
                    />
                    {errors.businessName && (
                      <p className="mt-1 text-xs text-rose-600">{errors.businessName}</p>
                    )}
                  </div>

                  {/* Select Package inside form */}
                  <div>
                    <label htmlFor="packageId" className="block text-xs font-bold text-slate-700">
                      Paket Website Dipilih
                    </label>
                    <select
                      id="packageId"
                      value={selectedPackageId}
                      onChange={(e) => onSelectPackage(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      {PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name} — {formatRupiah(pkg.price)}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Domain Idea */}
                  <div>
                    <label htmlFor="domainIdea" className="block text-xs font-bold text-slate-700">
                      Nama Domain Diinginkan (Opsional)
                    </label>
                    <input
                      id="domainIdea"
                      name="domainIdea"
                      type="text"
                      value={formData.domainIdea}
                      onChange={handleChange}
                      placeholder="Contoh: kopinusantara.id"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                {/* Payment Scheme */}
                <div className="mt-5">
                  <span className="block text-xs font-bold text-slate-700">Skema Pembayaran</span>
                  <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {PAYMENT_OPTIONS.map((opt) => (
                      <label
                        key={opt.id}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-3 text-xs font-semibold transition ${
                          formData.paymentTerm === opt.id
                            ? 'border-blue-600 bg-blue-50/70 text-blue-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentTerm"
                          value={opt.id}
                          checked={formData.paymentTerm === opt.id}
                          onChange={handleChange}
                          className="accent-blue-600"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div className="mt-5">
                  <label htmlFor="notes" className="block text-xs font-bold text-slate-700">
                    Catatan Kebutuhan & Referensi Desain
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Ceritakan warna favorit, fitur khusus, atau contoh website yang Anda suka..."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Buat Pesanan & Dapatkan Invoice</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Live Checkout Summary Sidebar */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h3 className="text-base font-extrabold text-slate-900">Ringkasan Keranjang Jasa</h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-700">
                  <Sparkles className="h-3 w-3" />
                  Live Update
                </span>
              </div>

              <div className="mt-4 space-y-4">
                <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                        Paket Utama
                      </span>
                      <h4 className="text-sm font-extrabold text-slate-900">
                        {selectedPackage.name}
                      </h4>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        Estimasi {selectedPackage.duration} • {selectedPackage.revisions}
                      </p>
                    </div>
                    <span className="text-sm font-extrabold text-slate-900">
                      {formatRupiah(selectedPackage.price)}
                    </span>
                  </div>
                </div>

                {/* Quick toggle add-ons right inside summary */}
                <div>
                  <span className="block text-xs font-bold text-slate-700 mb-2">
                    Add-On Tambahan (Klik untuk Tambah/Hapus):
                  </span>
                  <div className="space-y-2">
                    {ADDONS.map((addon) => {
                      const active = selectedAddonIds.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => onToggleAddon(addon.id)}
                          className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition cursor-pointer ${
                            active
                              ? 'border-blue-500 bg-blue-50/70 font-bold text-slate-900'
                              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <CheckCircle2
                              className={`h-4 w-4 ${
                                active ? 'text-blue-600' : 'text-slate-300'
                              }`}
                            />
                            {addon.name}
                          </span>
                          <span className="font-semibold text-slate-800">
                            +{formatRupiah(addon.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Total Breakdown */}
                <div className="space-y-2 border-t border-slate-200 pt-4 text-xs">
                  <div className="flex items-center justify-between text-slate-600">
                    <span>Total Harga Paket & Add-on</span>
                    <span className="font-bold text-slate-900">{formatRupiah(totalPrice)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-slate-900">
                      {formData.paymentTerm === 'dp-50'
                        ? 'Nominal DP 50% Sekarang'
                        : 'Nominal Pelunasan 100%'}
                    </span>
                    <span className="text-lg font-extrabold text-blue-600">
                      {formatRupiah(payableAmount)}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-emerald-50 p-3.5 text-[11px] text-emerald-800 flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" />
                  <span>
                    Pembayaran dilakukan setelah diskusi kebutuhan awal di WhatsApp dan persetujuan
                    desain wireframe pertama.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
