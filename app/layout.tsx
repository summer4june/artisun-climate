import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const cormorant = localFont({
  src: '../public/fonts/PPEditorialNew-Regular.woff2',
  variable: '--font-cormorant',
});

const mulish = localFont({
  src: [
    {
      path: '../public/fonts/SuisseIntl-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/SuisseIntl-Medium.woff2',
      weight: '500',
      style: 'normal',
    }
  ],
  variable: '--font-mulish',
});

export const metadata: Metadata = {
  title: 'Thorgal Experience',
  description: 'Cinematic scroll experience replicated in Next.js',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${mulish.variable}`}>
      <body className="bg-[#050508] text-[#f0ede6] overflow-hidden antialiased">
        {children}
      </body>
    </html>
  );
}
