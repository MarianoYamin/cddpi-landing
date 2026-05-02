/**
 * @archivo    Stats.tsx
 * @modulo     Tecnología de Punta
 * @descripcion Sección con contadores animados que crecen al entrar en viewport.
 *              Usa Intersection Observer para detectar visibilidad y framer-motion
 *              para animar el número desde 0 hasta el valor final.
 *              Refuerza la autoridad técnica del centro: estudios, precisión,
 *              especialistas y años de trayectoria.
 * @dependencias framer-motion
 * @version    1.0.0
 * @actualizado 2026-04-25
 */

'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Activity, Target, Users, Clock } from 'lucide-react';

// ── Métricas que se muestran ────────────────────────────────────────
// Cada métrica define el número final, formato (sufijo / decimales) y un icono
const STATS = [
  {
    icon: Activity,
    value: 50000,
    suffix: '+',
    label: 'Estudios realizados',
    decimals: 0,
  },
  {
    icon: Target,
    value: 99.9,
    suffix: '%',
    label: 'Precisión diagnóstica',
    decimals: 1,
  },
  {
    icon: Users,
    value: 35,
    suffix: '+',
    label: 'Especialistas',
    decimals: 0,
  },
  {
    icon: Clock,
    value: 24,
    suffix: '/7',
    label: 'Atención continua',
    decimals: 0,
  },
];

// ── Componente individual: un contador que anima de 0 al valor final ────
// Aceptamos refStart como señal de inicio (cuando la sección entra al viewport)
function Counter({
  end,
  decimals,
  start,
  duration = 2,
}: {
  end: number;
  decimals: number;
  start: boolean;
  duration?: number;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;

    let raf = 0;
    const startTime = performance.now();

    // Función de easing — desacelera al final para sensación más natural
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const tick = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      setValue(end * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, end, duration]);

  // Formateo con separadores de miles para números grandes
  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.floor(value).toLocaleString('es-AR');

  return <>{formatted}</>;
}

export default function Stats() {
  // Ref de la sección — usamos useInView para disparar la animación una sola vez
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section
      id="tecnologia"
      ref={sectionRef}
      className="relative py-28 px-6 lg:px-12 overflow-hidden"
    >
      {/* Línea técnica decorativa superior */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 divider-cyan" />

      <div className="max-w-7xl mx-auto">
        {/* ── Header de sección ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="tag-cyan mb-4">Tecnología de Punta</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
            Números que respaldan{' '}
            <span className="text-cyan text-glow-cyan">la precisión</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Más de dos décadas innovando en diagnóstico por imágenes con los
            estándares de calidad más exigentes del mercado.
          </p>
        </motion.div>

        {/* ── Grid de contadores ────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative p-8 border border-cyan/15 hover:border-cyan/50 transition-all duration-500
                           bg-gradient-to-br from-cyan/[0.02] to-transparent"
              >
                {/* Esquinas decorativas tipo HUD militar */}
                <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-cyan opacity-60" />
                <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-cyan opacity-60" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-cyan opacity-60" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-cyan opacity-60" />

                <Icon
                  className="w-7 h-7 text-cyan mb-6 group-hover:scale-110 transition-transform duration-500"
                  strokeWidth={1.5}
                />

                <div className="text-4xl md:text-5xl font-bold text-white mb-2 tabular-nums">
                  <Counter
                    end={stat.value}
                    decimals={stat.decimals}
                    start={inView}
                  />
                  <span className="text-cyan">{stat.suffix}</span>
                </div>

                <div className="text-xs uppercase tracking-widest text-white/50">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
