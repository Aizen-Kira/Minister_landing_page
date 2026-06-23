import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { ministerData } from '@/data/minister';
import { SectionHeading } from '@/components/ui/section-heading';

export async function NewsUpdates() {
  const t = await getTranslations('Sections');
  const common = await getTranslations('Common');
  const locale = await getLocale();

  return (
    <section id="news" className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading tag={t('newsTag')} title={t('news')} />
        <div className="-mx-4 flex snap-x gap-5 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {ministerData.news.map((item) => (
            <article key={item.titleEn} className="min-w-[82vw] snap-start overflow-hidden rounded-md bg-white shadow-sm md:min-w-0">
              <div className="relative aspect-video">
                <Image src={item.image} alt={locale === 'ta' ? item.titleTa : item.titleEn} fill loading="lazy" className="object-cover" sizes="(min-width: 768px) 33vw, 82vw" />
              </div>
              <div className="p-5">
                <time className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary-dark">{new Date(item.date).toLocaleDateString(locale === 'ta' ? 'ta-IN' : 'en-IN')}</time>
                <h3 className="mt-4 text-xl font-bold leading-snug text-primary">{locale === 'ta' ? item.titleTa : item.titleEn}</h3>
                <a href={item.link} className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-primary">
                  {common('readMore')} <ArrowRight size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
