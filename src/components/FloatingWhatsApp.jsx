import React, { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/formatters';

const QUICK_TOPICS = [
  {
    label: 'Konsultasi Paket UMKM',
    message: 'Halo Flawless Solution, saya ingin konsultasi mengenai paket Landing Page UMKM Rp 1,5 jt.',
  },
  {
    label: 'Buat Toko Online / E-Commerce',
    message: 'Halo Flawless Solution, saya mau bikin website toko online dengan checkout QRIS dan ongkir.',
  },
  {
    label: 'Tanya Estimasi Web Custom',
    message: 'Halo Flawless Solution, saya ingin diskusi pembuatan sistem web / aplikasi custom.',
  },
];

export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      {open && (
        <div className="mb-3 w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-80">
          <div className="flex items-center justify-between bg-emerald-600 px-4 py-3 text-white">
            <div>
              <p className="text-sm font-extrabold">Konsultasi WhatsApp</p>
              <p className="text-[11px] text-emerald-100">Balas cepat • Rata-rata &lt; 5 menit</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup popup WhatsApp"
              className="rounded-lg p-1 text-emerald-100 hover:bg-emerald-700 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-4 space-y-2.5">
            <p className="text-xs text-slate-600">
              Pilih topik di bawah untuk langsung chat dengan developer kami:
            </p>
            {QUICK_TOPICS.map((topic) => (
              <a
                key={topic.label}
                href={buildWhatsAppLink(topic.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-800 transition hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800"
              >
                <span>{topic.label}</span>
                <Send className="h-3.5 w-3.5 text-emerald-600" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="animate-float-slow flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-white shadow-lg shadow-emerald-600/30 transition hover:bg-emerald-700 cursor-pointer"
        aria-label="Konsultasi via WhatsApp"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="text-xs font-extrabold sm:text-sm">Konsultasi WA</span>
      </button>
    </div>
  );
}
