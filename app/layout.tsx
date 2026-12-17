import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Geetanjali Health Care - Better Care at Home',
  description: 'Advanced home healthcare services, sleep solutions and medical equipment support.',
  // 👇 Yeh line add ki gayi hai (v=2 se browser ka purana cache toot jayega)
  icons: {
    icon: '/favicon.ico?v=2',
  },
};

// ✅ Ensure this is a proper default export
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}