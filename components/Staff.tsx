/**
 * @archivo    Staff.tsx
 * @modulo     Excelencia Médica
 * @descripcion Sección 'Excelencia Médica' con 4 perfiles de especialistas.
 *              Cada card usa glassmorphism (backdrop-blur + borde cian translúcido)
 *              y la foto se muestra en B/N con filtro CSS, coloreándose a tonos
 *              cian al hacer hover. Datos de los médicos son ficticios.
 *              Las cards entran con stagger animation y rotación 3D sutil.
 * @dependencias framer-motion, next/image
 * @version    1.0.0
 * @actualizado 2026-04-25
 */

'use client';

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Linkedin } from 'lucide-react';

// ── Perfiles ficticios de staff médico ──────────────────────────────
// Datos inventados: nombres, especialidades, matrículas y bios.
// Las fotos vienen de Unsplash con seeds estables (URLs públicas).
const DOCTORS = [
  {
    name: 'Dra. Valentina Aguirre',
    specialty: 'Neuroradiología',
    license: 'M.P. 47.218',
    bio: 'Pionera en aplicación de IA para detección temprana de patologías neurológicas. Especialista en RM funcional 3T.',
    photo:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&auto=format&fit=crop&q=80',
  },
  {
    name: 'Dr. Mateo Bertolini',
    specialty: 'Diagnóstico Cardiovascular',
    license: 'M.P. 38.904',
    bio: 'Líder en cardio-RM y AngioTC coronaria. Investigador en cuantificación automatizada de score cálcico.',
    photo:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&auto=format&fit=crop&q=80',
  },
  {
    name: 'Dra. Camila Reinaldi',
    specialty: 'Imagen Oncológica',
    license: 'M.P. 52.671',
    bio: 'Experta en PET-CT y staging oncológico. Coautora de protocolos de seguimiento con radiómica avanzada.',
    photo:
      'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&auto=format&fit=crop&q=80',
  },
  {
    name: 'Dr. Joaquín Saldívar',
    specialty: 'Imagen Musculoesquelética',
    license: 'M.P. 41.532',
    bio: 'Especialista en RM de alto campo para lesiones deportivas. Asesor de equipos profesionales de élite.',
    photo:
      'https://images.unsplash.com/photo-1612531386530-97286d97c2d2?w=800&auto=format&fit=crop&q=80',
  },
];

export default function Staff() {
  // Trigger de animación cuando la sección entra al viewport
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section id="staff" className="relative py-28 px-6 lg:px-12 overflow-hidden">
      {/* Halo radial cian de fondo */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-radial-cyan opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        {/* ── Header de sección ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="tag-cyan mb-4">
            <Award size={12} />
            Excelencia Médica
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
            El equipo detrás de{' '}
            <span className="text-cyan text-glow-cyan">cada diagnóstico</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Médicos de subespecialidad con formación internacional y experiencia
            comprobada en los centros más exigentes del país.
          </p>
        </motion.div>

        {/* ── Grid de tarjetas ──────────────────────────────────── */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DOCTORS.map((doctor, i) => (
            <motion.article
              key={doctor.license}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: i * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -8 }}
              className="glass-card group flex flex-col"
            >
              {/* ── Foto con filtro B/N → Cian en hover ─────────── */}
              <div className="photo-bw-wrapper relative aspect-[4/5] overflow-hidden">
                <Image
                  src={doctor.photo}
                  alt={`Foto de ${doctor.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="photo-bw object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay con scanlines técnicas — solo visible al hacer hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(0deg, rgba(0,255,255,0.06) 0px, rgba(0,255,255,0.06) 1px, transparent 1px, transparent 3px)',
                  }}
                />

                {/* Etiqueta con matrícula — esquina inferior */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="bg-black/70 backdrop-blur-md px-2 py-1 text-[10px] font-mono tracking-widest text-cyan border border-cyan/30">
                    {doctor.license}
                  </span>
                  <a
                    href="#"
                    aria-label={`LinkedIn de ${doctor.name}`}
                    className="w-8 h-8 flex items-center justify-center bg-black/70 backdrop-blur-md text-cyan border border-cyan/30 hover:bg-cyan hover:text-black transition-colors"
                  >
                    <Linkedin size={14} />
                  </a>
                </div>

                {/* Esquinas HUD */}
                <div className="absolute top-2 left-2 w-3 h-3 border-l border-t border-cyan/60" />
                <div className="absolute top-2 right-2 w-3 h-3 border-r border-t border-cyan/60" />
              </div>

              {/* ── Información textual ──────────────────────────── */}
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-cyan text-[10px] font-mono uppercase tracking-[0.25em] mb-2">
                  {doctor.specialty}
                </span>
                <h3 className="text-lg font-bold text-white mb-3 leading-tight group-hover:text-cyan transition-colors duration-300">
                  {doctor.name}
                </h3>
                <p className="text-xs text-white/50 leading-relaxed">
                  {doctor.bio}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
