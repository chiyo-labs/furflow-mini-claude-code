import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'FurFlow Mini',
  description: '古着出品前の準備管理ツール — 撮影・採寸・状態メモをひとまとめに',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={geist.variable}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
