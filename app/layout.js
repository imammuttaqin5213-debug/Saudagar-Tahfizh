import { Amiri } from 'next/font/google';
import localFont from 'next/font/local';
import Splash from '../components/Splash';
import './globals.css';

const jakarta = localFont({
  src: [
    { path: './fonts/PlusJakartaSans-Regular.ttf', weight: '400' },
    { path: './fonts/PlusJakartaSans-Bold.ttf', weight: '700' },
    { path: './fonts/PlusJakartaSans-ExtraBold.ttf', weight: '800' },
  ],
});

const amiri = Amiri({ subsets: ['arabic'], weight: '400', variable: '--arab' });

export const metadata = {
  title: 'Saudagar Tahfidz 20',
  description: 'Angkatan santri penghafal Quran yang belajar dagang untuk berangkat ke Haramain pada Maret 2028.',
};
export const viewport = { themeColor: '#000000' };

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={`${jakarta.className} ${amiri.variable}`}><Splash />{children}</body>
    </html>
  );
}
