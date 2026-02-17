import './globals.css';
import NavBar from '@/components/NavBar';
import Providers from './providers';
import { Sora, Merriweather } from 'next/font/google';

const sora = Sora({ subsets: ['latin'], variable: '--font-sora' });
const merriweather = Merriweather({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-merri' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${merriweather.variable}`}>
      <body>
        <Providers>
          <NavBar />
          <main className="main-shell">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
