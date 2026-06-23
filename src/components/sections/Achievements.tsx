import * as Icons from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { ministerData } from '@/data/minister';
import { SectionHeading } from '@/components/ui/section-heading';

export async function Achievements() {
  const t = await getTranslations('Sections');
  const locale = await getLocale();

  return (
    <section id="achievements" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading tag={t('achievementsTag')} title={t('achievements')} />
        <div className="grid gap-6 md:grid-cols-2">
          {ministerData.achievements.map((item) => {
            const Icon = (Icons[item.icon as keyof typeof Icons] || Icons.Award) as Icons.LucideIcon;
            return (
              <article key={item.titleEn} className="rounded-md border border-l-4 border-neutral-200 border-l-transparent bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-l-primary hover:shadow-minister">
                <div className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-primary text-white"><Icon size={24} /></span>
                  <div>
                    <h3 className="text-xl font-bold text-primary">{locale === 'ta' ? item.titleTa : item.titleEn}</h3>
                    <p className="mt-2 leading-7 text-muted">{locale === 'ta' ? item.descTa : item.descEn}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
