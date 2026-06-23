import { CalendarDays, ArrowRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { ministerData } from '@/data/minister';
import { Button } from '@/components/ui/button';

export async function AppointmentCTA() {
  const t = await getTranslations('CTA');

  return (
    <section className="bg-accent py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 md:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div>
          <h2 className="text-3xl font-bold text-primary-dark md:text-4xl">{t('title')}</h2>
          <p className="mt-3 text-xl font-bold text-primary">{t('subtitle')}</p>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-primary-dark/85">{t('body')}</p>
          <Button href={ministerData.appointmentPageUrl} className="mt-8 bg-primary-dark text-white hover:bg-primary" variant="primary">
            {t('button')} <ArrowRight size={18} />
          </Button>
        </div>
        <div className="relative mx-auto grid aspect-[4/3] w-full max-w-md place-items-center rounded-md border-2 border-primary/20 bg-white/30">
          <div className="absolute inset-8 rounded-md border-2 border-primary/30 bg-surface/80" />
          <CalendarDays className="relative h-32 w-32 text-primary" strokeWidth={1.5} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
