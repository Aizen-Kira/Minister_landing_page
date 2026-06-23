import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { ministerData } from '@/data/minister';
import '../globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#A00000'
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const title = locale === 'ta' ? `${ministerData.name.ta} | அதிகாரப்பூர்வ இணையதளம்` : `${ministerData.name.en} | Official Website`;
  const description =
    locale === 'ta'
      ? 'தமிழ்நாட்டில் TVK அடையாளத்துடன் மக்கள் சேவை, நலத்திட்ட தகவல்கள் மற்றும் சந்திப்பு வழிகளுக்கான அதிகாரப்பூர்வ பொது இணையதளம்.'
      : 'Official public website for a Tamil Nadu TVK public representative, featuring constituency updates, welfare information, and appointment access.';

  return {
    metadataBase: new URL('https://your-domain.com'),
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: '/og-image.png' }],
      locale: locale === 'ta' ? 'ta_IN' : 'en_IN',
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png']
    },
    icons: {
      icon: [
        { url: '/icon.png', type: 'image/png' },
        { url: '/icon.webp', type: 'image/webp' }
      ],
      shortcut: '/icon.png',
      apple: '/apple-touch-icon.png'
    }
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={locale === 'ta' ? 'font-tamil' : 'font-sans'}>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&family=Playfair+Display:wght@700;900&family=Noto+Sans+Tamil:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
        <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
