import { NextIntlClientProvider } from 'next-intl';
import type { Metadata } from 'next';
import '../globals.css';
import { Manrope } from 'next/font/google'
import { getMessages, setRequestLocale } from 'next-intl/server';
import { Providers } from '../providers/providers';
import GlobalBackground from '@/widgets/background/ui/GlobalBackground';

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700']
})

export const metadata: Metadata = {
  title: 'NazdarDev',
  description: 'Dev Space',
};

export default async function RootLayout({
  children, 
  params 
}: { 
  children: React.ReactNode; 
  params: Promise<{locale:string}>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html 
      lang={locale} 
      className={manrope.variable}
      suppressHydrationWarning  
      >
      <body className="antialiased">
        <NextIntlClientProvider
          key={locale}
          locale={locale}
          messages={messages}
        >
          <Providers>
            <GlobalBackground />
            {children}
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}