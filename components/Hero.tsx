/**
 * @archivo    Hero.tsx
 * @modulo     Hero / Sección principal
 * @descripcion Hero con Canvas de react-three-fiber renderizando una nube de
 *              partículas (point cloud) en forma de cerebro humano. Sobre el
 *              canvas se superpone un escaneo láser horizontal que recorre la
 *              vista y genera un efecto de barrido tecnológico.
 *              Diseño: dark mode + cian, copy de impacto, dos CTAs principales.
 * @dependencias react-three-fiber, drei, three, framer-motion
 * @version    1.0.0
 * @actualizado 2026-04-25
 */

'use client';

import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import { ArrowRight, ScanLine } from 'lucide-react';
import * as THREE from 'three';

// ── Generador de point cloud — cerebro estilizado ────────────────────────
// Distribuye N partículas dentro de una forma orgánica (elipsoide deformado)
// que evoca un cerebro / órgano humano sin requerir un modelo .glb externo.
function generateBrainPoints(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    // Distribución esférica con ruido para simular surcos cerebrales
    const phi = Math.acos(2 * Math.random() - 1);
    const theta = 2 * Math.PI * Math.random();
    // Radio variable: simula la forma irregular del cerebro
    const noise = Math.sin(phi * 6) * 0.15 + Math.cos(theta * 4) * 0.12;
    const r = 1.6 + noise + (Math.random() - 0.5) * 0.2;
    // Conversión esféricas → cartesianas
    const x = r * Math.sin(phi) * Math.cos(theta);
    // Achatamos en Y para forma cerebral (no esférica perfecta)
    const y = r * Math.cos(phi) * 0.85;
    const z = r * Math.sin(phi) * Math.sin(theta) * 1.1;
    positions.set([x, y, z], i * 3);
  }
  return positions;
}

// ── Componente: nube de partículas que rota lentamente ──────────────────
function BrainPointCloud() {
  const pointsRef = useRef<THREE.Points>(null);
  // useMemo evita regenerar las posiciones en cada render
  const positions = useMemo(() => generateBrainPoints(5000), []);

  // Rotación continua del modelo + efecto de respiración (escala sutil)
  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.15;
    pointsRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
    // Pulso sutil que da sensación de "vida"
    const breath = 1 + Math.sin(t * 1.5) * 0.02;
    pointsRef.current.scale.set(breath, breath, breath);
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#00FFFF"
        size={0.018}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

// ── Anillo orbital — sumamos un detalle visual técnico alrededor ────────
function OrbitRing() {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z = state.clock.getElapsedTime() * 0.1;
  });
  return (
    <mesh ref={ringRef} rotation={[Math.PI / 2.3, 0, 0]}>
      <torusGeometry args={[2.6, 0.005, 8, 100]} />
      <meshBasicMaterial color="#00FFFF" transparent opacity={0.4} />
    </mesh>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* ── Capa 1: Grid técnico de fondo ───────────────────────────── */}
      <div className="absolute inset-0 bg-grid-cyan bg-grid-md opacity-30 pointer-events-none" />

      {/* ── Capa 2: Halo radial cian ────────────────────────────────── */}
      <div className="absolute inset-0 bg-radial-cyan pointer-events-none" />

      {/* ── Capa 3: Canvas 3D — cerebro de partículas ──────────────── */}
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 60 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.4} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#00FFFF" />
            <BrainPointCloud />
            <OrbitRing />
            {/* Permitimos rotar el modelo arrastrando — sin zoom para no romper layout */}
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={0.5}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* ── Capa 4: Escaneo láser horizontal ────────────────────────── */}
      {/* Banda amplia de glow + línea central brillante, ambas animadas */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="laser-glow" />
        <div className="laser-line" />
      </div>

      {/* ── Capa 5: Contenido / Copy del Hero ───────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Columna texto */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex mb-6"
            >
              <span className="tag-cyan">
                <ScanLine size={12} />
                Centro de Diagnóstico · Tecnología 2026
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6">
              <span className="block text-white">Precisión</span>
              <span className="block text-glow-cyan text-cyan">
                a nivel celular.
              </span>
            </h1>

            <p className="text-base md:text-lg text-white/60 max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed">
              Diagnóstico por imágenes con tecnología de última generación.
              Resonancia 3 Tesla, PET-CT, Tomografía Multislice y más — operados
              por especialistas líderes en su campo.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#contacto" className="btn-cyan group">
                Solicitar Turno
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a href="#servicios" className="btn-cyan-outline">
                Ver Servicios
              </a>
            </div>

            {/* Datos técnicos rápidos — refuerza la sensación de precisión */}
            <div className="mt-14 grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0">
              {[
                { value: '24/7', label: 'Atención' },
                { value: '< 24h', label: 'Resultados' },
                { value: 'ISO', label: 'Certificado' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="border-l border-cyan/30 pl-3"
                >
                  <div className="text-cyan font-bold text-xl">{item.value}</div>
                  <div className="text-white/40 text-[10px] uppercase tracking-widest">
                    {item.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Columna derecha vacía — el modelo 3D es el background y se ve por detrás */}
          <div className="hidden lg:block" aria-hidden />
        </div>
      </div>

      {/* ── Indicador de scroll ─────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-cyan/60 text-[10px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-cyan to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
