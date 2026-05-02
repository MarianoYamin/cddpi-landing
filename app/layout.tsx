/**
 * @archivo    layout.tsx
 * @modulo     App Root Layout
 * @descripcion Layout raíz de la SPA. Define metadata SEO, fuente Inter,
 *              y envuelve toda la aplicación en el body con el dark mode absoluto.
 *              No incluye lógica de UI — solo el shell.
 * @dependencias next/font (Inter), globals.css
 * @version    1.0.0
 * @actualizado 2026-04-25
 */

import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

// Carga optimizada de Inter desde Google Fonts (auto self-host por Next)
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

// ── SEO — meta tags obligatorios ──────────────────────────────────
export const metadata: Metadata = {
  title: 'CDDPI · Centro de Diagnóstico por Imágenes de Alta Tecnología',
  description:
    'Resonancia 3 Tesla, Tomografía Multislice, Ecografía Doppler y Medicina Nuclear. Diagnóstico de precisión con tecnología de última generación.',
  keywords: [
    'centro de diagnóstico',
    'resonancia magnética',
    'tomografía',
    'ecografía',
    'medicina nuclear',
    'imágenes médicas',
  ],
  authors: [{ name: 'CDDPI' }],
  openGraph: {
    title: 'CDDPI · Diagnóstico por Imágenes',
    description:
      'Centro de diagnóstico médico con tecnología de vanguardia. Precisión, rapidez y atención humana.',
    type: 'website',
    locale: 'es_AR',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans antialiased bg-black text-white">
        {children}
      </body>
    </html>
  );
}
