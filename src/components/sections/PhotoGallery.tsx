'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { ministerData } from '@/data/minister';
import { SectionHeading } from '@/components/ui/section-heading';

export function PhotoGallery() {
  const t = useTranslations('Sections');
  const common = useTranslations('Common');
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (active === null) return;
      if (event.key === 'Escape') setActive(null);
      if (event.key === 'ArrowRight') setActive((active + 1) % ministerData.gallery.length);
      if (event.key === 'ArrowLeft') setActive((active - 1 + ministerData.gallery.length) % ministerData.gallery.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  const current = active === null ? null : ministerData.gallery[active];

  return (
    <section id="gallery" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading tag={t('galleryTag')} title={t('gallery')} />
        <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
          {ministerData.gallery.map((image, index) => (
            <button key={image.src} onClick={() => setActive(index)} className="mb-4 block w-full overflow-hidden rounded-md focus:outline-none focus:ring-2 focus:ring-accent" aria-label={image.alt}>
              <Image src={image.src} alt={image.alt} width={600} height={index % 3 === 0 ? 760 : 460} loading="lazy" className="h-auto w-full object-cover transition hover:scale-105" />
            </button>
          ))}
        </div>
      </div>
      {current && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/85 p-4" role="dialog" aria-modal="true">
          <button className="absolute right-4 top-4 grid min-h-11 min-w-11 place-items-center rounded-md bg-white text-primary" onClick={() => setActive(null)} aria-label="Close image">
            <X />
          </button>
          <button className="absolute left-4 top-1/2 grid min-h-11 min-w-11 -translate-y-1/2 place-items-center rounded-md bg-white text-primary" onClick={() => setActive((active! - 1 + ministerData.gallery.length) % ministerData.gallery.length)} aria-label={common('previous')}>
            <ChevronLeft />
          </button>
          <Image src={current.src} alt={current.alt} width={1200} height={800} className="max-h-[82vh] w-auto rounded-md object-contain" />
          <button className="absolute right-4 top-1/2 grid min-h-11 min-w-11 -translate-y-1/2 place-items-center rounded-md bg-white text-primary" onClick={() => setActive((active! + 1) % ministerData.gallery.length)} aria-label={common('next')}>
            <ChevronRight />
          </button>
        </div>
      )}
    </section>
  );
}
