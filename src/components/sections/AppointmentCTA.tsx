import { CalendarDays, ArrowRight } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { ministerData } from '@/data/minister';
import { Button } from '@/components/ui/button';

export async function AppointmentCTA() {
  const t = await getTranslations('CTA');
  const locale = await getLocale();

  return (
    <section className="bg-primary py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 md:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div>
          <h2 className="text-3xl font-bold text-white md:text-4xl">{t('title')}</h2>
          <p className="mt-3 text-xl font-bold text-accent">{t('subtitle')}</p>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/85">{t('body')}</p>
          <Button href={ministerData.appointmentPageUrl} className="mt-8 bg-accent text-neutral-900 hover:bg-accent-light" variant="accent" size="lg">
            {t('button')} <ArrowRight size={18} />
          </Button>
          <div className="mt-4">
            <Button href={{ pathname: '/appointment/track', params: {}, query: {} } as never} variant="ghost" className="border-white/30 text-white hover:bg-white/10">
              {locale === 'ta' ? 'சந்திப்பு நிலை' : 'Track Appointment'}
            </Button>
          </div>
        </div>
        <div className="relative mx-auto grid aspect-[4/3] w-full max-w-md place-items-center rounded-md border-2 border-accent/30 bg-white/10">
          <div className="absolute inset-8 rounded-md border-2 border-accent/40 bg-neutral-900/30" />
          <CalendarDays className="relative h-32 w-32 text-accent" strokeWidth={1.5} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
