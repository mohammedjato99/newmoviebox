import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MovieBase',
  description: 'Discover popular movies',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        
        <nav className="navbar">
          <Link href="/" className="nav-logo">
            🎬 MovieBase
          </Link>

          <div className="nav-links">
            <Link href="/" className="nav-link">
              Home
            </Link>
            <Link href="/movies" className="nav-link">
              Browse
            </Link>
          </div>
        </nav>

        <main className="main-content">
          {children}
        </main>

      </body>
    </html>
  );
}