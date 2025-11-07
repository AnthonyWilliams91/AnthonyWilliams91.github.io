import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { CartProvider } from '@/lib/CartContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Mount West Watch Co. | Swiss Precision Meets American Adventure',
  description: 'Explore our collection of Swiss-made automatic watches designed for adventure. Featuring Sellita SW200 movements, premium materials, and rugged refinement. Pre-order now, shipping March 2026.',
  keywords: 'watches, swiss watches, automatic watches, luxury watches, adventure watches, Sellita SW200',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CartProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
