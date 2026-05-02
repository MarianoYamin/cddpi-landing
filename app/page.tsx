/**
 * @archivo    page.tsx
 * @modulo     SPA Root Page
 * @descripcion Composición principal de la SPA. Ensambla todas las secciones
 *              en orden: Navbar → Hero → Stats → Services → Staff → Booking → Footer.
 *              Se ejecuta como server component salvo los hijos que usan 'use client'.
 * @dependencias Todos los componentes de /components
 * @version    1.0.0
 * @actualizado 2026-04-25
 */

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Services from '@/components/Services';
import Staff from '@/components/Staff';
import Booking from '@/components/Booking';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Staff />
      <Booking />
      <Footer />
    </main>
  );
}
