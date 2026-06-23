import * as Icons from 'lucide-react';
import { ExternalLink } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { ministerData } from '@/data/minister';
import { SectionHeading } from '@/components/ui/section-heading';

export async function GovernmentSchemes() {
  const t = await getTranslations('Sections');
  const common = await getTranslations('Common');
  const locale = await getLocale();

  return (
    <section id="schemes" className="bg-neutral-900 py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading tag={t('schemesTag')} title={t('schemes')} light />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ministerData.schemes.map((scheme) => {
            const Icon = (Icons[scheme.icon as keyof typeof Icons] || Icons.FileText) as Icons.LucideIcon;
            return (
              <article key={scheme.nameEn} className="rounded-md border border-white/15 bg-white/[0.08] p-6 backdrop-blur transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-white/15 hover:shadow-[0_12px_30px_rgba(245,197,24,0.12)] hover:border-accent/30">
                <Icon className="text-accent" size={32} aria-hidden="true" />
                <h3 className="mt-5 text-xl font-bold">{locale === 'ta' ? scheme.nameTa : scheme.nameEn}</h3>
                <p className="mt-3 leading-7 text-white/75">{locale === 'ta' ? scheme.descTa : scheme.descEn}</p>
                <a href={scheme.link} className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-accent" target="_blank" rel="noopener noreferrer">
                  {common('external')} <ExternalLink size={18} />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
