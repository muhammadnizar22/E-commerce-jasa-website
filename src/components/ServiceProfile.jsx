import React from 'react';
import { MonitorSmartphone, ReceiptText, Zap, Headphones } from 'lucide-react';
import { SERVICE_PILLARS, WORKFLOW_STEPS } from '../data/servicesData';

const ICONS = {
  responsive: MonitorSmartphone,
  transparent: ReceiptText,
  performance: Zap,
  support: Headphones,
};

export default function ServiceProfile() {
  return (
    <section id="layanan" className="border-t border-navy/15 bg-cornflower py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-navy px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-lime-laser">
            Profil Layanan Kami
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Mengapa Ratusan Bisnis Memilih Flawless Solution?
          </h2>
          <p className="mt-3 text-sm font-medium leading-relaxed text-navy/85 sm:text-base">
            Kami membangun website dengan standar kode modern React.js, desain yang mudah digunakan
            pelanggan di ponsel maupun laptop, serta rincian biaya yang jujur sejak awal.
          </p>
        </div>

        {/* 4 Service Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_PILLARS.map((pillar) => {
            const IconComponent = ICONS[pillar.id] || MonitorSmartphone;
            return (
              <div
                key={pillar.id}
                className="group rounded-2xl border border-cornflower/30 bg-navy p-6 text-white shadow-lg shadow-navy/15 transition hover:-translate-y-1 hover:border-lime-laser"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cornflower/20 text-lime-laser transition group-hover:bg-lime-laser group-hover:text-navy">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-lime-laser px-2.5 py-1 text-[11px] font-extrabold text-navy">
                    {pillar.metric}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-bold text-white">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cornflower">{pillar.description}</p>
              </div>
            );
          })}
        </div>

        {/* Transparent Workflow */}
        <div className="mt-16 rounded-3xl border border-cornflower/30 bg-navy p-6 text-white shadow-xl shadow-navy/20 sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-lime-laser">
                Alur Pengerjaan Terstruktur
              </span>
              <h3 className="mt-1.5 text-xl font-extrabold sm:text-2xl">
                4 Langkah Mudah Hingga Website Anda Online
              </h3>
            </div>
            <p className="text-xs text-cornflower sm:max-w-xs sm:text-right">
              Setiap tahap dapat Anda pantau langsung lewat link preview di ponsel maupun laptop.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-cornflower/25 bg-cornflower/10 p-5"
              >
                <span className="inline-block rounded-lg bg-lime-laser px-2.5 py-1 text-xs font-extrabold text-navy">
                  Langkah {item.step}
                </span>
                <h4 className="mt-3 text-base font-bold text-white">{item.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-cornflower">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
