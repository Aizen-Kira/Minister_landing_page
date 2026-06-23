'use client';

import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import { ministerData } from '@/data/minister';
import { localized } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const fade = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };

export function Hero() {
  const t = useTranslations('Hero');
  const nav = useTranslations('Nav');
  const locale = useLocale();
  const name = localized(ministerData.name, locale);
  const designation = localized(ministerData.title, locale);
  const secondaryText = localized(ministerData.secondaryTitle, locale);

  return (
    <section id="home" className="relative flex min-h-dvh items-center overflow-hidden bg-neutral-900 pt-20 text-white">
      <div className="absolute inset-0 bg-[linear-gradient(115deg,#120000_0%,#2b0000_38%,#7A0000_70%,#A00000_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_40%,rgba(245,197,24,0.20),transparent_30%),radial-gradient(circle_at_18%_22%,rgba(255,255,255,0.08),transparent_22%)]" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 md:py-18 lg:min-h-[calc(100dvh-5rem)] lg:grid-cols-[1.03fr_0.97fr] lg:px-8">
        <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1 } } }} className="max-w-3xl">
          <motion.p variants={fade} className="mb-7 inline-flex rounded-full bg-primary-light/80 px-5 py-2.5 text-sm font-bold text-white shadow-minister ring-1 ring-accent/35">
            {localized(ministerData.party, locale)}
          </motion.p>
          <motion.h1 variants={fade} className="font-display max-w-5xl text-4xl font-black leading-[1.15] tracking-tight text-white drop-shadow-[0_5px_22px_rgba(0,0,0,0.35)] sm:text-5xl md:text-6xl lg:text-[4.5rem]">
            {name}
          </motion.h1>
          <motion.p variants={fade} className="mt-7 text-2xl font-black leading-snug text-accent md:text-3xl">
            {designation}
          </motion.p>
          <motion.div variants={fade} className="mt-6 h-px w-24 bg-accent" />
          <motion.p variants={fade} className="mt-7 text-lg font-bold text-accent md:text-xl">
            {secondaryText}
          </motion.p>
          <motion.p variants={fade} className="mt-6 max-w-2xl text-lg leading-9 text-white/90 md:text-xl">{t('bio')}</motion.p>
          <motion.div variants={fade} className="mt-9 flex flex-wrap gap-4">
            <Button href={ministerData.appointmentPageUrl} variant="accent" size="lg" className="min-w-52 text-base">{nav('book')}</Button>
            <Button href="#about" variant="ghost" size="lg" className="min-w-44 text-base">{t('learn')}</Button>
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="relative mx-auto w-full max-w-[520px] lg:max-w-[560px]">
          <div className="absolute -inset-4 border border-accent/35 shadow-[0_0_80px_rgba(245,197,24,0.16)] [clip-path:polygon(10%_0,100%_0,90%_100%,0_100%)]" />
          <div className="relative overflow-hidden bg-primary-deeper shadow-[0_32px_90px_rgba(0,0,0,0.52)] ring-1 ring-white/10 [clip-path:polygon(10%_0,100%_0,90%_100%,0_100%)]">
            <Image
              src={ministerData.heroPhoto}
              alt={name}
              width={1024}
              height={1024}
              priority
              quality={95}
              sizes="(min-width: 1280px) 560px, (min-width: 1024px) 46vw, (min-width: 768px) 520px, 92vw"
              className="aspect-square w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
      <a href="#about" className="absolute bottom-6 left-1/2 grid min-h-11 min-w-11 -translate-x-1/2 place-items-center rounded-full border border-primary-light bg-neutral-900/40 text-accent" aria-label={t('scroll')}>
        <ChevronDown className="animate-bounce" />
      </a>
    </section>
  );
}
