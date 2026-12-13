import React, { useRef, useState } from 'react';
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  MessageCircle,
  QrCode,
  Smartphone,
  Tag,
  X,
} from 'lucide-react';
import { buildWhatsAppLink } from '../utils/formatters';

function getSafeOriginUrl(hash = '') {
  if (typeof window === 'undefined') return 'https://flawlesssolution.id';
  const base = `${window.location.origin}${window.location.pathname}`;
  return hash ? `${base}${hash}` : base;
}

const QR_MODES = [
  {
    id: 'mobile-preview',
    label: 'Buka di Ponsel',
    icon: Smartphone,
    title: 'Scan untuk Uji Tampilan Ponsel',
    description:
      'Sedang membuka dari laptop? Arahkan kamera HP Anda ke QR Code ini untuk langsung membuka katalog Flawless Solution di ponsel.',
    getUrl: () => getSafeOriginUrl(),
  },
  {
    id: 'whatsapp-chat',
    label: 'Chat WhatsApp',
    icon: MessageCircle,
    title: 'Scan untuk Konsultasi WhatsApp Instan',
    description:
      'Langsung terhubung ke WhatsApp tim Flawless Solution tanpa perlu menyimpan nomor telepon secara manual.',
    getUrl: () =>
      buildWhatsAppLink(
        'Halo Flawless Solution, saya scan QR Code akses cepat dan ingin konsultasi pembuatan website.'
      ),
  },
  {
    id: 'pricing-catalog',
    label: 'Daftar Paket',
    icon: Tag,
    title: 'Scan untuk Akses Cepat Daftar Paket',
    description:
      'Bagikan atau simpan QR Code ini untuk membuka rincian paket harga transparan kapan saja.',
    getUrl: () => getSafeOriginUrl('#paket'),
  },
];

function QRCodeInteractivePanel({ compact = false }) {
  const [activeMode, setActiveMode] = useState('whatsapp-chat');
  const [copied, setCopied] = useState(false);
  const canvasWrapperRef = useRef(null);

  const currentMode = QR_MODES.find((m) => m.id === activeMode) || QR_MODES[0];
  const targetUrl = currentMode.getUrl();

  const handleDownloadPng = () => {
    const canvas = canvasWrapperRef.current?.querySelector('canvas');
    if (!canvas) return;
    const pngUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = `flawless-solution-qr-${currentMode.id}.png`;
    link.click();
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* Mode Tabs */}
      <div className="flex flex-wrap justify-center gap-2">
        {QR_MODES.map((mode) => {
          const Icon = mode.icon;
          const active = mode.id === activeMode;
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => setActiveMode(mode.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                active
                  ? 'bg-lime-laser text-navy shadow-sm'
                  : 'border border-cornflower/40 bg-navy text-white hover:border-lime-laser hover:text-lime-laser'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{mode.label}</span>
            </button>
          );
        })}
      </div>

      {/* QR Code Card */}
      <div className="mt-6 flex flex-col items-center rounded-3xl border border-cornflower/35 bg-cornflower/15 p-6 shadow-md">
        <div className="rounded-2xl border-2 border-lime-laser bg-white p-4">
          <QRCodeSVG
            value={targetUrl}
            size={compact ? 176 : 200}
            level="H"
            fgColor="#17213F"
            bgColor="#FFFFFF"
            includeMargin={false}
          />
        </div>

        {/* Hidden high-res canvas for PNG download */}
        <div ref={canvasWrapperRef} className="hidden" aria-hidden="true">
          <QRCodeCanvas
            value={targetUrl}
            size={512}
            level="H"
            fgColor="#17213F"
            bgColor="#FFFFFF"
            includeMargin
          />
        </div>

        <h4 className="mt-4 text-center text-sm font-extrabold text-white">
          {currentMode.title}
        </h4>
        <p className="mt-1 max-w-xs text-center text-xs leading-relaxed text-cornflower">
          {currentMode.description}
        </p>

        {/* Actions */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-1.5 rounded-xl bg-lime-laser px-4 py-2 text-xs font-extrabold text-navy transition hover:brightness-95 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Unduh PNG</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cornflower/40 bg-navy px-4 py-2 text-xs font-bold text-white transition hover:border-lime-laser hover:text-lime-laser cursor-pointer"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-lime-laser" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{copied ? 'Tautan Disalin' : 'Salin Tautan'}</span>
          </button>

          <a
            href={targetUrl}
            target={activeMode === 'whatsapp-chat' ? '_blank' : undefined}
            rel={activeMode === 'whatsapp-chat' ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center gap-1.5 rounded-xl bg-cornflower px-3.5 py-2 text-xs font-extrabold text-navy transition hover:bg-lime-laser"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Buka Link</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function QuickAccessQR({ modalOpen, onCloseModal }) {
  return (
    <>
      <section id="qr-akses" className="border-t border-navy/15 bg-cornflower py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-cornflower/30 bg-navy p-6 text-white shadow-2xl shadow-navy/25 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-lime-laser px-3.5 py-1.5 text-xs font-extrabold text-navy">
                <QrCode className="h-4 w-4" />
                <span>QR Code untuk Akses Cepat</span>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Pindah dari Laptop ke Ponsel atau Chat WhatsApp dalam 1 Detik
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-cornflower sm:text-base">
                Gunakan kamera smartphone atau aplikasi pemindai QR Anda untuk langsung mengakses
                layanan kami, menyimpan katalog paket harga, atau memulai konsultasi WhatsApp
                tanpa mengetik nomor.
              </p>

              <div className="mt-6 space-y-3 text-sm text-white">
                <div className="flex items-start gap-3 rounded-2xl border border-cornflower/25 bg-cornflower/10 p-4">
                  <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-lime-laser" />
                  <div>
                    <span className="block font-bold text-white">
                      Cek Responsivitas Langsung di HP Anda
                    </span>
                    <span className="text-xs text-cornflower">
                      Pilih tab &ldquo;Buka di Ponsel&rdquo; dan pindai kodenya untuk merasakan
                      kecepatan website ini di layar smartphone.
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-cornflower/25 bg-cornflower/10 p-4">
                  <Download className="mt-0.5 h-5 w-5 shrink-0 text-lime-laser" />
                  <div>
                    <span className="block font-bold text-white">
                      Bonus QR Code Promosi untuk Website Bisnis Anda
                    </span>
                    <span className="text-xs text-cornflower">
                      Setiap pemesanan website di Flawless Solution mendapatkan file QR Code resolusi
                      tinggi siap pasang di kemasan produk, brosur, dan meja kasir.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <QRCodeInteractivePanel />
            </div>
          </div>
        </div>
      </section>

      {/* Quick QR Modal triggered from Navbar */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm"
          onClick={onCloseModal}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-cornflower/35 bg-navy p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <QrCode className="h-5 w-5 text-lime-laser" />
                <h3 className="text-base font-extrabold text-white">QR Code Akses Cepat</h3>
              </div>
              <button
                type="button"
                onClick={onCloseModal}
                aria-label="Tutup QR modal"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-cornflower/40 bg-navy text-cornflower hover:border-lime-laser hover:text-lime-laser cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <QRCodeInteractivePanel compact />
          </div>
        </div>
      )}
    </>
  );
}
