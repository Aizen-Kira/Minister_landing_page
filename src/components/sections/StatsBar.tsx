'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { ministerData } from '@/data/minister';

function useVisible() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

export function StatsBar() {
  const locale = useLocale();
  const { ref, visible } = useVisible();

  return (
    <section ref={ref} className="bg-primary-dark py-8 text-white" aria-label="Minister statistics">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {ministerData.stats.map((stat) => (
          <div key={stat.labelEn} className="text-center">
            <p className="text-4xl font-bold text-accent md:text-5xl">{visible ? stat.value : '0'}</p>
            <p className="mt-2 text-sm font-bold uppercase tracking-wide text-white/70">{locale === 'ta' ? stat.labelTa : stat.labelEn}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
