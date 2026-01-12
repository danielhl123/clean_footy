
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { MonitorPlay } from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Clean Footy - Popup Free',
  description: 'Watch football streams without the clutter.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col bg-[#121212]">
          <header className="bg-black border-b border-[#333] sticky top-0 z-50">
            <div className="container-custom h-14 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {/* Footybite uses a simple text logo mostly, or an image. We'll simulate with text. */}
                <MonitorPlay size={20} className="text-[#007bff]" />
                <h1 className="text-xl font-bold text-white tracking-tight">
                  Clean<span className="text-[#007bff]">Footy</span>
                </h1>
              </div>

              <nav className="text-sm">
                <ul className="flex gap-4">
                  <li><a href="#" className="text-white hover:text-[#007bff] transition-colors">Home</a></li>
                  <li><a href="#" className="text-white hover:text-[#007bff] transition-colors">Livescore</a></li>
                </ul>
              </nav>
            </div>
          </header>

          <main className="flex-1 w-full">
            {children}
          </main>

          <footer className="bg-[#000] border-t border-[#333] py-8 text-center text-neutral-500 text-sm mt-8">
            <p>© 2026 Clean Footy. Educational purpose only.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
