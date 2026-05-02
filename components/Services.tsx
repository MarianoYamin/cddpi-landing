/**
 * @archivo    Services.tsx
 * @modulo     Servicios y Tecnología
 * @descripcion Grid interactivo con los 4 servicios principales del centro:
 *              Resonancia 3T, Tomografía Multislice, Ecografía Doppler y
 *              Medicina Nuclear. Cada card tiene:
 *              - Icono minimalista
 *              - Título y descripción técnica
 *              - Lista de estudios típicos
 *              - Hover con borde cian luminoso y elevación
 *              Las cards entran con stagger animation al hacer scroll.
 * @dependencias framer-motion, lucide-react
 * @version    1.0.0
 * @actualizado 2026-04-25
 */

'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Brain,
  Layers,
  Waves,
  Atom,
  ArrowUpRight,
} from 'lucide-react';

// ── Catálogo de servicios — data ficticia pero realista ─────────────
const SERVICES = [
  {
    icon: Brain,
    code: '01',
    title: 'Resonancia Magnética 3 Tesla',
    description:
      'Imágenes de altísima resolución para diagnóstico neurológico, musculoesquelético y oncológico sin radiación ionizante.',
    features: [
      'Cerebro y columna',
      'Articulaciones',
      'Estudios cardíacos',
      'Mama 3T',
    ],
  },
  {
    icon: Layers,
    code: '02',
    title: 'Tomografía Multislice',
    description:
      'TC de 128 cortes con reconstrucción 3D en tiempo real. Estudios rápidos con dosis de radiación mínima.',
    features: [
      'AngioTC',
      'TC de tórax',
      'Score cálcico',
      'Colonoscopía virtual',
    ],
  },
  {
    icon: Waves,
    code: '03',
    title: 'Ecografía Doppler',
    description:
      'Diagnóstico vascular y de partes blandas con equipos de última generación y elastografía cuantitativa.',
    features: [
      'Doppler vascular',
      'Ecografía obstétrica',
      'Partes blandas',
      'Elastografía',
    ],
  },
  {
    icon: Atom,
    code: '04',
    title: 'Medicina Nuclear',
    description:
      'PET-CT y SPECT para diagnóstico oncológico, cardíaco y neurológico funcional con radiofármacos de alta pureza.',
    features: [
      'PET-CT 18F-FDG',
      'Centellografías',
      'SPECT cardíaco',
      'Tiroides',
    ],
  },
];

export default function Services() {
  // Ref para animar las cards al entrar en viewport
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="servicios" className="relative py-28 px-6 lg:px-12 overflow-hidden">
      {/* Fondo: grid sutil + halo */}
      <div className="absolute inset-0 bg-grid-cyan bg-grid-md opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        {/* ── Header de sección ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl"
        >
          <span className="tag-cyan mb-4">Servicios</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
            Equipamiento{' '}
            <span className="text-cyan text-glow-cyan">de vanguardia</span>
          </h2>
          <p className="text-white/50 text-lg">
            Cada estudio realizado con los protocolos internacionales más
            exigentes y supervisado por médicos de subespecialidad.
          </p>
        </motion.div>

        {/* ── Grid de servicios ─────────────────────────────────── */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-cyan/10">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.code}
                initial={{ opacity: 0, y: 60 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative bg-black p-8 lg:p-10 hover:bg-gradient-to-br hover:from-cyan/[0.04] hover:to-transparent
                           transition-all duration-500 cursor-pointer"
              >
                {/* Código numérico — esquina superior derecha */}
                <span className="absolute top-6 right-6 text-cyan/40 font-mono text-xs tracking-widest">
                  {service.code} / 04
                </span>

                {/* Icono con halo cian que se intensifica en hover */}
                <div className="relative inline-flex mb-8">
                  <div className="absolute inset-0 bg-cyan/20 blur-2xl group-hover:bg-cyan/40 transition-all duration-700 rounded-full" />
                  <Icon
                    className="relative w-12 h-12 text-cyan group-hover:scale-110 transition-transform duration-500"
                    strokeWidth={1.2}
                  />
                </div>

                <h3 className="text-xl font-bold text-white mb-3 leading-tight group-hover:text-cyan transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-sm text-white/50 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Lista de estudios típicos — separada por línea cian */}
                <div className="pt-6 border-t border-cyan/10 group-hover:border-cyan/30 transition-colors duration-500">
                  <ul className="space-y-2">
                    {service.features.map((f) => (
                      <li
                        key={f}
                        className="text-xs text-white/60 flex items-center gap-2"
                      >
                        <span className="w-1 h-1 bg-cyan" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Flecha CTA — aparece en hover */}
                <ArrowUpRight
                  className="absolute bottom-6 right-6 w-5 h-5 text-cyan opacity-0 -translate-x-2 -translate-y-2
                             group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500"
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
