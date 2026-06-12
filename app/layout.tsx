import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Anayat Academy | Excellence in Modern Education',
    template: '%s | Anayat Academy',
  },
  description: 'Anayat Academy provides world-class educational resources, expert mentorship, and career-focused courses for ambitious students.',
  keywords: ['Anayat Academy', 'Best Academy', 'Online Learning', 'Education Institute'],
  openGraph: {
    title: 'Anayat Academy',
    description: 'Empowering the next generation of leaders.',
    url: 'https://anayatacademy.com',
    siteName: 'Anayat Academy',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true} className="bg-white text-slate-900 overflow-x-hidden">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
