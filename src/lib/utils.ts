import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type Locale = 'en' | 'ta';

export function localized<T extends { en: string; ta: string }>(value: T, locale: string) {
  return locale === 'ta' ? value.ta : value.en;
}
