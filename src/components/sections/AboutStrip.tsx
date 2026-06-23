import Image from 'next/image';
import { Award, BookOpen, MapPin, Users } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { ministerData } from '@/data/minister';
import { localized } from '@/lib/utils';

export async function AboutStrip() {
  const t = await getTranslations('About');
  const locale = await getLocale();
  const name = localized(ministerData.name, locale);

  const highlights = [
    { icon: BookOpen, text: t('education') },
    { icon: Award, text: t('role') },
    { icon: MapPin, text: t('constituency') }
  ];

  return (
    <section id="about" className="bg-surface py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div className="relative">
          <div className="rounded-md border-4 border-accent bg-white p-4 shadow-minister">
            <Image src={ministerData.photo} alt={name} width={560} height={700} className="aspect-[4/5] w-full rounded object-cover" />
            <div className="mt-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-bold text-primary">{localized(ministerData.party, locale)}</p>
                <p className="text-sm text-muted">{localized(ministerData.constituency, locale)}</p>
              </div>
              <Users className="text-accent" aria-hidden="true" />
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-accent">{t('tag')}</p>
          <h2 className="mt-2 text-3xl font-bold text-primary md:text-4xl">{name}</h2>
          <p className="mt-6 text-lg leading-8 text-slate-700">{t('bio1')}</p>
          <p className="mt-4 text-lg leading-8 text-slate-700">{t('bio2')}</p>
          <div className="mt-8 grid gap-4">
            {highlights.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-primary">
                <span className="grid h-11 w-11 place-items-center rounded-md bg-primary text-white"><Icon size={20} /></span>
                <span className="font-bold">{text}</span>
              </div>
            ))}
          </div>
          <a href="#" className="mt-8 inline-flex min-h-11 items-center font-bold text-primary underline decoration-accent decoration-2 underline-offset-8">{t('read')}</a>
        </div>
      </div>
    </section>
  );
}
