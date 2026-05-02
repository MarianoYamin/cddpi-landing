/**
 * @archivo    Footer.tsx
 * @modulo     Footer
 * @descripcion Pie de página con 3 columnas: branding + links rápidos + horario,
 *              más una franja inferior con copyright y mapa embebido en modo
 *              oscuro (Google Maps con styled URL parameter "dark").
 *              Incluye links a redes sociales con iconos minimalistas.
 * @dependencias lucide-react
 * @version    1.0.0
 * @actualizado 2026-04-25
 */

'use client';

import { Activity, Instagram, Facebook, Linkedin, Twitter, MapPin } from 'lucide-react';

// ── Links sociales ──────────────────────────────────────────────────
const SOCIAL = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
];

// ── Links de navegación ─────────────────────────────────────────────
const FOOTER_LINKS = {
  Servicios: [
    'Resonancia 3T',
    'Tomografía',
    'Ecografía',
    'Medicina Nuclear',
  ],
  Centro: ['Sobre Nosotros', 'Staff Médico', 'Tecnología', 'Convenios'],
  Pacientes: ['Reservar Turno', 'Preparación', 'Resultados Online', 'FAQ'],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-cyan/15 bg-black mt-20">
      {/* ── Mapa en modo oscuro — Google Maps embed con dark styles ─ */}
      <div className="relative h-72 w-full overflow-hidden border-b border-cyan/10">
        <iframe
          title="Ubicación CDDPI"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-64.20,-31.43,-64.16,-31.40&layer=mapnik"
          className="w-full h-full"
          style={{
            // Filtros CSS para forzar el aspecto dark mode sobre OSM
            filter:
              'invert(1) hue-rotate(180deg) brightness(0.85) contrast(0.95) saturate(0.7)',
          }}
          loading="lazy"
        />
        {/* Overlay tinte cian sutil para integrar con el resto de la web */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/40 via-transparent to-black/60" />
        <div className="absolute inset-0 pointer-events-none bg-cyan/5 mix-blend-overlay" />

        {/* Pin con datos de ubicación */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="relative">
            <div className="absolute inset-0 bg-cyan/30 blur-2xl animate-pulse" />
            <div className="relative bg-black border border-cyan px-4 py-3 flex items-center gap-3">
              <MapPin className="text-cyan" size={16} />
              <div className="text-xs">
                <div className="text-white font-semibold">CDDPI Centro</div>
                <div className="text-white/50">Av. Colón 1234, Córdoba</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Contenido principal del footer ─────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Branding + descripción */}
          <div className="lg:col-span-4">
            <a href="#" className="flex items-center gap-3 mb-6">
              <Activity className="w-7 h-7 text-cyan" />
              <span className="text-white font-bold tracking-widest">CDDPI</span>
            </a>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
              Centro de Diagnóstico por Imágenes con tecnología de vanguardia y
              equipo médico de excelencia.
            </p>

            {/* Redes sociales */}
            <div className="flex gap-3">
              {SOCIAL.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center border border-cyan/20 text-white/60 hover:text-cyan hover:border-cyan transition-all duration-300 hover:shadow-cyan"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Columnas de links */}
          {Object.entries(FOOTER_LINKS).map(([title, items]) => (
            <div key={title} className="lg:col-span-2">
              <h4 className="text-cyan text-[10px] uppercase tracking-[0.25em] mb-4 font-bold">
                {title}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-white/50 hover:text-cyan transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Horario y contacto */}
          <div className="lg:col-span-2">
            <h4 className="text-cyan text-[10px] uppercase tracking-[0.25em] mb-4 font-bold">
              Contacto
            </h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li>+54 351 555-1234</li>
              <li>turnos@cddpi.com.ar</li>
              <li className="pt-2 border-t border-cyan/10">
                <span className="text-white/70">Lun-Vie</span> 7:00–21:00
              </li>
              <li>
                <span className="text-white/70">Sábados</span> 8:00–14:00
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── Barra inferior ─────────────────────────────────────── */}
      <div className="border-t border-cyan/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30 font-mono tracking-wide">
            © {new Date().getFullYear()} CDDPI · Centro de Diagnóstico por Imágenes ·
            Todos los derechos reservados
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-white/30 hover:text-cyan transition">
              Privacidad
            </a>
            <a href="#" className="text-xs text-white/30 hover:text-cyan transition">
              Términos
            </a>
            <a href="#" className="text-xs text-white/30 hover:text-cyan transition">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
