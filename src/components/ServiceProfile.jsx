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
    <section id="layanan" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Profil Layanan Kami
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Mengapa Ratusan Bisnis Memilih Flawless Solution?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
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
                className="group rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-lg hover:shadow-slate-200/50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                    {pillar.metric}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-bold text-slate-900">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.description}</p>
              </div>
            );
          })}
        </div>

        {/* Transparent Workflow */}
        <div className="mt-16 rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
                Alur Pengerjaan Terstruktur
              </span>
              <h3 className="mt-1.5 text-xl font-extrabold sm:text-2xl">
                4 Langkah Mudah Hingga Website Anda Online
              </h3>
            </div>
            <p className="text-xs text-slate-300 sm:max-w-xs sm:text-right">
              Setiap tahap dapat Anda pantau langsung lewat link preview di ponsel maupun laptop.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-800 bg-slate-800/60 p-5"
              >
                <span className="inline-block rounded-lg bg-blue-600/20 px-2.5 py-1 text-xs font-extrabold text-blue-400">
                  Langkah {item.step}
                </span>
                <h4 className="mt-3 text-base font-bold text-white">{item.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
