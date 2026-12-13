import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Eye,
  Laptop,
  Smartphone,
  Sparkles,
  X,
  ArrowRight,
} from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/servicesData';
import PortfolioMockup from './PortfolioMockup';

const CATEGORIES = ['Semua', 'Toko Online', 'Company Profile', 'Landing Page', 'Sistem Web'];

export default function PortfolioGallery({ onSelectSimilarPackage }) {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalDevice, setModalDevice] = useState('desktop');

  const filteredItems =
    activeCategory === 'Semua'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const openModal = (item) => {
    setSelectedProject(item);
    setModalDevice('desktop');
  };

  const handleOrderSimilar = (item) => {
    setSelectedProject(null);
    onSelectSimilarPackage(item.packageUsed);
  };

  return (
    <section id="portofolio" className="border-t border-navy/15 bg-cornflower py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading & Filter */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="inline-block rounded-full bg-navy px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-lime-laser">
              Galeri Contoh Hasil Kerja
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Portofolio Website Siap Pakai &amp; Terbukti Konversi
            </h2>
            <p className="mt-2.5 text-sm font-medium text-navy/85 sm:text-base">
              Klik salah satu proyek di bawah untuk menguji pratinjau tampilan Laptop dan Ponselnya.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
                  activeCategory === category
                    ? 'bg-lime-laser text-navy shadow-sm'
                    : 'border border-navy/30 bg-navy text-white hover:border-lime-laser hover:text-lime-laser'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-navy/25 bg-navy text-white shadow-lg shadow-navy/20 transition hover:-translate-y-1 hover:border-lime-laser"
            >
              {/* Visual Preview Area */}
              <div
                onClick={() => openModal(item)}
                className="relative cursor-pointer border-b border-cornflower/20 bg-cornflower/15 p-5 sm:p-7"
              >
                <div className="mb-3 flex items-center justify-between text-white">
                  <span className="rounded-full bg-navy px-3 py-1 text-[11px] font-bold text-lime-laser">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-navy/90 px-2.5 py-1 text-[11px] font-semibold text-cornflower">
                    <Clock className="h-3 w-3 text-lime-laser" />
                    {item.completionTime}
                  </span>
                </div>

                <div className="transition-transform duration-300 group-hover:scale-[1.02]">
                  <PortfolioMockup projectId={item.id} mode="card" />
                </div>

                <div className="mt-3 flex items-center justify-end">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-lime-laser px-3 py-1.5 text-xs font-extrabold text-navy shadow-sm">
                    <Eye className="h-3.5 w-3.5" />
                    Preview Laptop &amp; HP
                  </span>
                </div>
              </div>

              {/* Project Details */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-white">{item.title}</h3>
                    <span className="text-xs font-bold text-lime-laser">{item.packageUsed}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-cornflower">{item.summary}</p>

                  {/* Metrics */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="inline-flex items-center gap-1 rounded-lg bg-cornflower/15 px-2.5 py-1 text-[11px] font-bold text-lime-laser border border-cornflower/30"
                      >
                        <Sparkles className="h-3 w-3" />
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-cornflower/20 pt-4">
                  <button
                    type="button"
                    onClick={() => openModal(item)}
                    className="text-xs font-bold text-cornflower hover:text-lime-laser cursor-pointer"
                  >
                    Detail Fitur Proyek →
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOrderSimilar(item)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-lime-laser px-4 py-2 text-xs font-extrabold text-navy transition hover:brightness-95 cursor-pointer"
                  >
                    <span>Pesan Tipe Serupa</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Portfolio Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-cornflower/30 bg-navy text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-cornflower/25 bg-navy/95 px-6 py-4 backdrop-blur-sm">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-lime-laser">
                  {selectedProject.category} • {selectedProject.client}
                </span>
                <h3 className="text-lg font-extrabold text-white">{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup modal"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-cornflower/40 text-cornflower hover:border-lime-laser hover:text-lime-laser cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {/* Device Switcher */}
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold text-cornflower">Mode Pratinjau Responsif:</span>
                <div className="inline-flex rounded-xl bg-cornflower/15 p-1">
                  <button
                    type="button"
                    onClick={() => setModalDevice('desktop')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                      modalDevice === 'desktop'
                        ? 'bg-lime-laser text-navy shadow-sm'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    <Laptop className="h-3.5 w-3.5" />
                    Laptop
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalDevice('mobile')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                      modalDevice === 'mobile'
                        ? 'bg-lime-laser text-navy shadow-sm'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    Ponsel
                  </button>
                </div>
              </div>

              {/* Preview Box */}
              <div className="flex min-h-[260px] items-center justify-center rounded-2xl bg-cornflower p-6">
                <div className={modalDevice === 'desktop' ? 'w-full max-w-lg' : ''}>
                  <PortfolioMockup projectId={selectedProject.id} mode={modalDevice} />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-sm font-bold text-white">Ringkasan Proyek</h4>
                  <p className="mt-2 text-sm leading-relaxed text-cornflower">
                    {selectedProject.summary}
                  </p>
                  <p className="mt-3 text-xs text-cornflower/85">
                    Paket yang digunakan:{' '}
                    <strong className="text-lime-laser">{selectedProject.packageUsed}</strong> (
                    {selectedProject.completionTime})
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Fitur Utama Terpasang</h4>
                  <ul className="mt-2 space-y-2">
                    {selectedProject.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-sm text-white/90">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-lime-laser" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-3 border-t border-cornflower/20 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl border border-cornflower/40 px-5 py-2.5 text-xs font-bold text-white hover:bg-cornflower/20 cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => handleOrderSimilar(selectedProject)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-lime-laser px-6 py-2.5 text-xs font-extrabold text-navy shadow-sm hover:brightness-95 cursor-pointer"
                >
                  <span>Pesan Paket Serupa ({selectedProject.packageUsed})</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
