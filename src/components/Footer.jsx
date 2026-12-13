import React from 'react';
import { Code2, Mail, MapPin, MessageCircle } from 'lucide-react';
import { STUDIO_ADDRESS, STUDIO_EMAIL, WHATSAPP_DISPLAY } from '../data/servicesData';
import { buildWhatsAppLink } from '../utils/formatters';

export default function Footer() {
  return (
    <footer className="border-t border-cornflower/30 bg-navy text-cornflower">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-lime-laser text-navy">
                <Code2 className="h-5 w-5" />
              </div>
              <span className="text-lg font-extrabold text-white">
                Flawless <span className="text-cornflower">Solution</span>
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-cornflower">
              Studio pengembangan website berbasis React.js yang fokus pada kecepatan akses,
              tampilan responsif di ponsel maupun laptop, serta transparansi biaya untuk bisnis
              Indonesia.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-lime-laser">Navigasi</h4>
            <ul className="mt-3 space-y-2 text-xs text-white/90">
              <li>
                <a href="#layanan" className="hover:text-lime-laser">
                  Profil Layanan
                </a>
              </li>
              <li>
                <a href="#portofolio" className="hover:text-lime-laser">
                  Galeri Hasil Kerja
                </a>
              </li>
              <li>
                <a href="#paket" className="hover:text-lime-laser">
                  Daftar Paket Transparan
                </a>
              </li>
              <li>
                <a href="#pemesanan" className="hover:text-lime-laser">
                  Formulir Pemesanan
                </a>
              </li>
              <li>
                <a href="#qr-akses" className="hover:text-lime-laser">
                  QR Code Akses Cepat
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-lime-laser">Kontak Resmi</h4>
            <ul className="mt-3 space-y-2.5 text-xs text-white/90">
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-lime-laser" />
                <a
                  href={buildWhatsAppLink('Halo Flawless Solution, saya ingin bertanya tentang layanan.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-lime-laser"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-cornflower" />
                <span>{STUDIO_EMAIL}</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-cornflower" />
                <span>{STUDIO_ADDRESS}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-cornflower/25 pt-6 text-[11px] text-cornflower/85 sm:flex-row">
          <p>© {new Date().getFullYear()} Flawless Solution. Seluruh hak cipta dilindungi.</p>
          <p>Dibangun dengan React.js &amp; Tailwind CSS — Responsif di Ponsel &amp; Laptop.</p>
        </div>
      </div>
    </footer>
  );
}
