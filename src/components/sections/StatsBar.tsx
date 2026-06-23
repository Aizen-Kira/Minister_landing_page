import { useLocale } from 'next-intl';
import { ministerData } from '@/data/minister';

export function StatsBar() {
  const locale = useLocale();

  return (
    <section className="bg-neutral-900 py-8 text-white" aria-label="Minister statistics">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {ministerData.stats.map((stat, index) => (
          <div key={stat.labelEn} className="text-center">
            <p className="text-4xl font-black text-accent md:text-5xl [animation:stat-reveal_0.6s_ease_both]" style={{ animationDelay: `${index * 90}ms` }}>{stat.value}</p>
            <p className="mt-2 text-sm font-bold uppercase tracking-wide text-white/70">{locale === 'ta' ? stat.labelTa : stat.labelEn}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
