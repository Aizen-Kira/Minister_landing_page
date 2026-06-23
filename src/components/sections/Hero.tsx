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

  return (
    <section id="home" className="relative flex min-h-dvh items-center overflow-hidden bg-primary pt-20 text-white">
      <Image src={ministerData.heroImage} alt="Tamil Nadu public service background" fill priority className="object-cover opacity-60 [animation:ken-burns_10s_ease-in-out_infinite]" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary/80 to-primary/40" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1 } } }} className="max-w-3xl">
          <motion.p variants={fade} className="mb-5 inline-flex rounded-full border border-accent/60 bg-white/10 px-4 py-2 text-sm font-bold text-accent">
            {localized(ministerData.party, locale)}
          </motion.p>
          <motion.h1 variants={fade} className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">{name}</motion.h1>
          <motion.p variants={fade} className="mt-5 text-xl font-bold text-accent md:text-2xl">
            {localized(ministerData.title, locale)} · {localized(ministerData.constituency, locale)}
          </motion.p>
          <motion.p variants={fade} className="mt-6 max-w-2xl text-lg leading-8 text-white/85">{t('bio')}</motion.p>
          <motion.div variants={fade} className="mt-8 flex flex-wrap gap-4">
            <Button href={ministerData.appointmentPageUrl} variant="accent" className="text-base">{nav('book')}</Button>
            <Button href="#about" variant="ghost" className="text-base">{t('learn')}</Button>
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="relative mx-auto hidden w-full max-w-md lg:block">
          <div className="absolute -inset-4 rounded-t-full border border-accent/50" />
          <Image src={ministerData.photo} alt={name} width={480} height={600} priority className="relative rounded-t-full object-cover shadow-minister" />
        </motion.div>
      </div>
      <a href="#about" className="absolute bottom-6 left-1/2 grid min-h-11 min-w-11 -translate-x-1/2 place-items-center rounded-full border border-white/30 text-white" aria-label={t('scroll')}>
        <ChevronDown className="animate-bounce" />
      </a>
    </section>
  );
}
