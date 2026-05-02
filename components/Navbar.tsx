/**
 * @archivo    Navbar.tsx
 * @modulo     Navegación
 * @descripcion Navbar fijo superior con efecto glassmorphism que aparece al hacer scroll.
 *              Logo a la izquierda, links centrales con scroll suave a secciones,
 *              CTA "Reservar Turno" a la derecha. Responsive con menú hamburguesa.
 * @dependencias framer-motion, lucide-react
 * @version    1.0.0
 * @actualizado 2026-04-25
 */

'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Activity } from 'lucide-react';

// Links del menú — destinos por anchor para scroll suave
const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#staff', label: 'Staff' },
  { href: '#tecnologia', label: 'Tecnología' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Navbar() {
  // Estado: scrolled controla si el navbar muestra el fondo difuminado
  const [scrolled, setScrolled] = useState(false);
  // Estado: open controla el menú móvil
  const [open, setOpen] = useState(false);

  // Detectamos scroll para aplicar el efecto glassmorphism al navbar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/60 backdrop-blur-xl border-b border-cyan/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* ── Logo ───────────────────────────────────────────────── */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative">
            <Activity className="w-7 h-7 text-cyan group-hover:animate-pulse" />
            <div className="absolute inset-0 blur-lg bg-cyan/40 group-hover:bg-cyan/70 transition-all" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-white font-bold tracking-widest text-sm">
              CDDPI
            </span>
            <span className="text-cyan/60 text-[9px] font-mono tracking-[0.2em] uppercase">
              Diagnóstico ·  Imagen
            </span>
          </div>
        </a>

        {/* ── Links desktop ──────────────────────────────────────── */}
        <ul className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-sm text-white/70 hover:text-cyan transition-colors duration-300 tracking-wide uppercase font-medium
                           after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-cyan
                           hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* ── CTA + Menú móvil ───────────────────────────────────── */}
        <div className="flex items-center gap-4">
          <a href="#contacto" className="hidden lg:inline-flex btn-cyan">
            Reservar Turno
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="lg:hidden text-cyan p-2"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* ── Menú móvil desplegable ──────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-black/95 backdrop-blur-xl border-t border-cyan/20"
          >
            <ul className="flex flex-col p-6 gap-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block text-white/80 hover:text-cyan transition py-2 uppercase tracking-wide text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contacto"
                  onClick={() => setOpen(false)}
                  className="btn-cyan w-full mt-4"
                >
                  Reservar Turno
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
