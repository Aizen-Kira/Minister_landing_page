import { Globe2, Mail, MapPin, MessageCircle, Phone, Video } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { ministerData } from '@/data/minister';
import { localized } from '@/lib/utils';

const links = ['home', 'about', 'achievements', 'schemes', 'news', 'gallery', 'contact'] as const;
const hrefs = ['#home', '#about', '#achievements', '#schemes', '#news', '#gallery', '#contact'];

export async function Footer() {
  const t = await getTranslations('Footer');
  const nav = await getTranslations('Nav');
  const locale = await getLocale();
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-primary-dark pt-14 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full border border-accent bg-white text-sm font-bold text-primary">TN</div>
            <div>
              <p className="font-bold">{localized(ministerData.name, locale)}</p>
              <p className="text-sm text-white/70">{localized(ministerData.title, locale)}</p>
            </div>
          </div>
          <p className="mt-5 leading-7 text-white/70">{t('tagline')}</p>
          <div className="mt-5 flex gap-3">
            <a className="grid min-h-11 min-w-11 place-items-center rounded-md bg-white/10" href={ministerData.contact.socialX} aria-label="X"><MessageCircle size={20} /></a>
            <a className="grid min-h-11 min-w-11 place-items-center rounded-md bg-white/10" href={ministerData.contact.socialFB} aria-label="Facebook"><Globe2 size={20} /></a>
            <a className="grid min-h-11 min-w-11 place-items-center rounded-md bg-white/10" href={ministerData.contact.socialYT} aria-label="YouTube"><Video size={20} /></a>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-bold">{t('quick')}</h3>
          <nav className="mt-4 grid gap-3">
            {links.map((key, index) => <a key={key} href={hrefs[index]} className="text-white/75 hover:text-white">{nav(key)}</a>)}
          </nav>
        </div>
        <div>
          <h3 className="text-lg font-bold">{t('contact')}</h3>
          <div className="mt-4 grid gap-4 text-white/75">
            <p className="flex gap-3"><MapPin className="shrink-0 text-accent" size={20} />{ministerData.contact.office}</p>
            <p className="flex gap-3"><Phone className="shrink-0 text-accent" size={20} />{ministerData.contact.phone}</p>
            <p className="flex gap-3"><Mail className="shrink-0 text-accent" size={20} />{ministerData.contact.email}</p>
          </div>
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
