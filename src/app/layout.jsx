import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
});

export const metadata = {
  title: 'Luxury Hotel | Premium Cinematic Experience',
  description: 'A luxurious editorial style hotel landing page with smooth storytelling scroll animations.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="antialiased bg-cream text-dark-navy font-jakarta">
        {children}
      </body>
    </html>
  );
}
