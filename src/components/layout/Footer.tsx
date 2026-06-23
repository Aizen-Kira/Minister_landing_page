import { getLocale, getTranslations } from 'next-intl/server';
import { ministerData } from '@/data/minister';
import { localized } from '@/lib/utils';
import { TVKLogo } from '@/components/layout/TVKLogo';

const links = ['home', 'about', 'achievements', 'schemes'] as const;
const hrefs = ['#home', '#about', '#achievements', '#schemes'];

export async function Footer() {
  const t = await getTranslations('Footer');
  const nav = await getTranslations('Nav');
  const locale = await getLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 pt-14 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[1.3fr_0.7fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <TVKLogo width={74} height={48} />
            <div>
              <p className="font-bold">{localized(ministerData.name, locale)}</p>
              <p className="text-sm text-white/70">{localized(ministerData.title, locale)}</p>
            </div>
          </div>
          <p className="mt-5 leading-7 text-white/70">{t('tagline')}</p>
        </div>
        <div>
          <h3 className="text-lg font-bold">{t('quick')}</h3>
          <nav className="mt-4 grid gap-3">
            {links.map((key, index) => <a key={key} href={hrefs[index]} className="text-white/75 hover:text-white">{nav(key)}</a>)}
          </nav>
        </div>
      </div>
      <div className="mt-12 border-t border-white/10 py-5">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 text-sm text-white/65 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {year} {localized(ministerData.name, locale)}. All rights reserved.</p>
          <p>{t('powered')}</p>
        </div>
      </div>
    </footer>
  );
}
