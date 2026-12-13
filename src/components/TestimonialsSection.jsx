import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/servicesData';

export default function TestimonialsSection() {
  return (
    <section className="border-t border-navy/15 bg-cornflower py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-navy px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-lime-laser">
            Testimoni Klien
          </span>
          <h2 className="mt-3 text-2xl font-extrabold text-navy sm:text-3xl">
            Dipercaya Pemilik Usaha di Seluruh Indonesia
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.name}
              className="flex flex-col justify-between rounded-2xl border border-cornflower/30 bg-navy p-6 text-white shadow-lg shadow-navy/15"
            >
              <div>
                <div className="flex gap-1 text-lime-laser">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/90">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 border-t border-cornflower/25 pt-4">
                <p className="text-sm font-bold text-white">{item.name}</p>
                <p className="text-xs text-cornflower">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
