import type { Metadata } from 'next';
import { Montserrat, Open_Sans } from 'next/font/google';

import Header from '@/components/Header/Header';
import './globals.css';
import Footer from '@/components/Footer/Footer';
import ThemeProvider from '@/components/ThemeProvider/ThemeProvider';
import { NextAuthProvider } from '@/components/AuthProvider/AuthProvider';
import Toast from '@/components/Toast/Toast';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal'],
  variable: '--font-montserrat',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-opensans',
});

export const metadata: Metadata = {
  title: 'Hôtel Clair de Lune - Gestion des Réservations',
  description: 'Découvrez et réservez les meilleures chambres dans nos hôtels ruraux',
  keywords: 'hôtel, réservation, rural, France, Clair de Lune',
  authors: [{ name: 'Hôtel Clair de Lune' }],
  openGraph: {
    title: 'Hôtel Clair de Lune - Gestion des Réservations',
    description: 'Découvrez et réservez les meilleures chambres dans nos hôtels ruraux',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='fr'>
      <head>
        <link
          rel='stylesheet'
          href='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.0/css/all.min.css'
          crossOrigin='anonymous'
        />
      </head>
      <body className={`${montserrat.variable} ${openSans.variable} font-opensans`}>
        <NextAuthProvider>
          <ThemeProvider>
            <Toast />
            <main className='font-normal'>
              <Header />
              {children}
              <Footer />
            </main>
          </ThemeProvider>
        </NextAuthProvider>
      </body>
    </html>
  );
}
