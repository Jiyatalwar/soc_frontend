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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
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
        {/* Mount global observer once so any component with data-animate will be handled */}
        <AnimateOnScroll />
        {children}
      </body>
    </html>
  );
}
