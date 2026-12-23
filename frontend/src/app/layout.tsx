import type { Metadata } from 'next';


import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'KPI Dashboard',
  description: 'Dashboard integrado com Notion e GitHub',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='pt-BR'>
      <body>{children}</body>
    </html>
  );
}
