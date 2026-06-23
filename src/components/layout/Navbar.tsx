'use client';

import { Menu, X } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { useEffect, useState } from 'react';
import { ministerData } from '@/data/minister';
import { localized } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navKeys = ['home', 'about', 'achievements', 'schemes', 'news', 'gallery', 'contact'] as const;
const hrefs = ['#home', '#about', '#achievements', '#schemes', '#news', '#gallery', '#contact'];

export function Navbar() {
  const t = useTranslations('Nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(scrollY, [0, 80], ['rgba(27,58,107,0)', 'rgba(27,58,107,0.98)']);
  const name = localized(ministerData.name, locale);
  const title = localized(ministerData.title, locale);

  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  const switchLocale = () => {
    const next = locale === 'en' ? 'ta' : 'en';
    localStorage.setItem('locale', next);
    router.replace(pathname, { locale: next });
  };

  return (
    <motion.header style={{ backgroundColor }} className="fixed inset-x-0 top-0 z-50 border-b border-white/10 text-white backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex min-w-0 items-center gap-3" aria-label="Home">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-accent bg-white text-sm font-bold text-primary">TN</div>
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
          <button onClick={switchLocale} className="min-h-11 rounded-md border border-white/30 px-3 text-sm font-bold transition hover:bg-white/10" aria-label="Switch language">
            EN | த
          </button>
          <Button href={ministerData.appointmentPageUrl} variant="accent">{t('book')}</Button>
        </div>
        <button className="grid min-h-11 min-w-11 place-items-center rounded-md border border-white/30 lg:hidden" onClick={() => setOpen(true)} aria-label={t('menu')} aria-expanded={open}>
          <Menu size={24} />
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 bg-primary p-6 lg:hidden" role="dialog" aria-modal="true">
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
          <div className="mt-8 flex gap-3">
            <Button onClick={switchLocale} variant="light">EN | த</Button>
            <Button href={ministerData.appointmentPageUrl} variant="accent">{t('book')}</Button>
          </div>
        </div>
      )}
    </motion.header>
  );
}
