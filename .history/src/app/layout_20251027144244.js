// app/layout.js
import { Barlow } from 'next/font/google';
import './globals.css';
import AnimateOnScroll from './componantes/AnimateOnScroll';

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-barlow',
});

export const metadata = {
  title: 'Binary Global — SOCaaS',
  description: 'Always-on, AI-augmented SOC as a service...',
  openGraph: {
    title: 'Binary Global — SOCaaS',
    description: 'Always-on, AI-augmented SOC as a service...',
    images: ['/assets/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={barlow.variable}>
      <body>
        {/* Global scroll animation initializer — looks for elements with data-animate */}
        <AnimateOnScroll />
        {children}
      </body>
    </html>
  );
}
