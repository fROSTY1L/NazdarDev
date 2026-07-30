import { NextIntlClientProvider } from 'next-intl';
import type { Metadata } from 'next';
import './globals.css';
import { Manrope } from 'next/font/google'

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700']
})

type Props = {
  children: React.ReactNode;
};

export const metadata: Metadata = {
  title: 'NazdarDev',
  description: 'Dev Space',
};

export default async function RootLayout({ children }: Props) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="antialiased">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}