'use client';

import { useEffect, useMemo, useState, useCallback } from 'react';
import { CERTIFICATES, driveImg } from '@/data/certificates';

export default function CertificatesGallery() {
  // Years sorted newest-first (2027 will appear above 2026)
  const years = useMemo(
    () => Object.keys(CERTIFICATES).map(Number).sort((a, b) => b - a),
    []
  );

  // Flat list of all images for lightbox navigation
  const flat = useMemo(
    () => years.flatMap((y) => CERTIFICATES[y].map((c) => ({ ...c, year: y }))),
    [years]
  );
  const [active, setActive] = useState(null); // index in flat

  // ---- Scroll reveal: a single IntersectionObserver for the whole page ----
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => (el.dataset.visible = 'true'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.dataset.visible = 'true';
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // ---- Lightbox controls ----
  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (d) => setActive((i) => (i === null ? i : (i + d + flat.length) % flat.length)),
    [flat.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [active, close, step]);

  const reveal =
    'opacity-0 translate-y-6 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 data-[visible=true]:opacity-100 data-[visible=true]:translate-y-0';

  const current = active !== null ? flat[active] : null;

  return (
    <section id="certificates" className="relative w-full bg-[#FCFCFD] pt-28 pb-20 overflow-hidden">
      {/* subtle background grid (matches the hero) */}
      <div className="absolute inset-0 z-0 opacity-60 pointer-events-none bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        {/* Heading */}
        <header data-reveal className={`max-w-2xl mb-14 ${reveal}`}>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 leading-[1.1] tracking-tight">
            Anayat Academy Certificates
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Achievement certificates of our Lahore campus students, year by year. Click any certificate to view it full size.
          </p>

          {/* Year jump links */}
          <nav aria-label="Certificate years" className="mt-6 flex flex-wrap gap-2">
            {years.map((y) => (
              <a
                key={y}
                href={`#year-${y}`}
                className="px-4 py-1.5 rounded-full border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:border-primary hover:text-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                {y}
              </a>
            ))}
          </nav>
        </header>

        {/* Year-wise sections */}
        {years.map((year) => (
          <div key={year} id={`year-${year}`} className="mb-16 scroll-mt-24">
            <div data-reveal className={`flex items-baseline gap-4 mb-8 ${reveal}`}>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                Certificates {year}
              </h2>
              <span className="text-sm font-medium text-slate-500">
                {CERTIFICATES[year].length} certificates
              </span>
              <span className="flex-1 h-px bg-slate-200" />
            </div>

            <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {CERTIFICATES[year].map((c, i) => {
                const flatIndex = flat.findIndex((f) => f.year === year && f.drive === c.drive);
                return (
                  <li
                    key={c.drive}
                    data-reveal
                    style={{ transitionDelay: `${(i % 4) * 90}ms` }}
                    className={reveal}
                  >
                    <button
                      type="button"
                      onClick={() => setActive(flatIndex)}
                      aria-label={`View ${c.title} - ${c.course} certificate ${year}`}
                      className="group block w-full text-left rounded-xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-slate-300 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <div className="aspect-[3/4] bg-slate-100 overflow-hidden">
                        {/* Plain <img>: Drive thumbnails are already resized, so no next/image config is needed */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={driveImg(c.drive, 500)}
                          srcSet={`${driveImg(c.drive, 400)} 400w, ${driveImg(c.drive, 700)} 700w`}
                          sizes="(max-width:768px) 50vw, (max-width:1024px) 33vw, 25vw"
                          alt={`Anayat Academy certificate ${year} - ${c.title}, ${c.course}, Lahore`}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="px-3 py-3 sm:px-4">
                        <p className="text-sm font-bold text-slate-900 truncate">{c.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5 truncate">{c.course}</p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${current.title} certificate`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/90 backdrop-blur-sm p-4 animate-[fadeIn_.2s_ease-out]"
          onClick={close}
        >
          <button
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl leading-none"
          >
            ×
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            aria-label="Previous certificate"
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl"
          >
            ‹
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); step(1); }}
            aria-label="Next certificate"
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl"
          >
            ›
          </button>

          <figure className="max-h-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={driveImg(current.drive, 1400)}
              alt={`Anayat Academy certificate ${current.year} - ${current.title}`}
              referrerPolicy="no-referrer"
              className="max-h-[80vh] w-auto max-w-full rounded-lg shadow-2xl bg-white"
            />
            <figcaption className="mt-3 text-center text-white">
              <span className="font-bold">{current.title}</span>
              <span className="text-slate-300"> - {current.course} ({current.year})</span>
            </figcaption>
          </figure>
        </div>
      )}

      {/* lightbox fade animation */}
      <style jsx global>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
      `}</style>
    </section>
  );
}