'use client';

import { Menu, X } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { useEffect, useState } from 'react';
import { ministerData } from '@/data/minister';
import { cn, localized } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { TVKLogo } from '@/components/layout/TVKLogo';

const navKeys = ['home', 'about', 'achievements', 'schemes'] as const;
const hrefs = ['#home', '#about', '#achievements', '#schemes'];

function LanguageToggle({ locale, switchTo }: { locale: string; switchTo: (next: 'en' | 'ta') => void }) {
  return (
    <div className="flex overflow-hidden rounded-md border border-white/30">
      {(['en', 'ta'] as const).map((item) => (
        <button
          key={item}
          onClick={() => switchTo(item)}
          className={cn('min-h-11 px-3 text-sm font-bold transition', locale === item ? 'bg-accent text-neutral-900' : 'text-white hover:bg-white/10')}
          aria-label={`Switch to ${item}`}
        >
          {item === 'en' ? 'EN' : 'த'}
        </button>
      ))}
    </div>
  );
}

export function Navbar() {
  const t = useTranslations('Nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(scrollY, [0, 80], ['rgba(10,10,10,0)', 'rgba(160,0,0,0.97)']);
  const name = localized(ministerData.name, locale);
  const title = localized(ministerData.title, locale);

  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  const switchTo = (next: 'en' | 'ta') => {
    localStorage.setItem('locale', next);
    router.replace(pathname, { locale: next });
  };

  return (
    <motion.header style={{ backgroundColor }} className="fixed inset-x-0 top-0 z-50 border-b border-white/10 text-white backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex min-w-0 items-center gap-3" aria-label="Home">
          <TVKLogo />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold md:text-base">{name}</p>
            <p className="truncate text-xs text-white/75">{title}</p>
          </div>
        </a>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navKeys.map((key, index) => (
            <a key={key} href={hrefs[index]} className="group relative text-sm font-bold text-white/85 transition hover:text-white">
              {t(key)}
              <span className="absolute -bottom-2 left-0 h-0.5 w-0 bg-accent transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle locale={locale} switchTo={switchTo} />
          <Button href={ministerData.appointmentPageUrl} variant="accent">{t('book')}</Button>
        </div>
        <button className="grid min-h-11 min-w-11 place-items-center rounded-md border border-white/30 lg:hidden" onClick={() => setOpen(true)} aria-label={t('menu')} aria-expanded={open}>
          <Menu size={24} />
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm lg:hidden" role="dialog" aria-modal="true">
          <div className="ml-auto h-full w-[86vw] max-w-sm bg-primary-dark p-6 shadow-2xl [animation:drawer-in_0.25s_ease_both]">
            <div className="flex items-center justify-between">
              <p className="font-bold">{name}</p>
              <button className="grid min-h-11 min-w-11 place-items-center rounded-md border border-white/30" onClick={() => setOpen(false)} aria-label={t('close')}>
                <X size={24} />
              </button>
            </div>
            <nav className="mt-10 grid gap-2" aria-label="Main navigation">
              {navKeys.map((key, index) => (
                <a key={key} href={hrefs[index]} onClick={() => setOpen(false)} className="rounded-md px-2 py-4 text-2xl font-bold text-white">
                  {t(key)}
                </a>
              ))}
            </nav>
            <div className="mt-8 flex flex-wrap gap-3">
              <LanguageToggle locale={locale} switchTo={switchTo} />
              <Button href={ministerData.appointmentPageUrl} variant="accent">{t('book')}</Button>
            </div>
          </div>
        </div>
      )}
    </motion.header>
  );
}
