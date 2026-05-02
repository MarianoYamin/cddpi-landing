# Documentación — CDDPI Landing Page
> Para nuevos integrantes: este archivo es la fuente de verdad del proyecto.
> Leelo completo antes de tocar una línea de código.

**Última actualización:** 2026-04-25
**Versión:** 0.1.0
**Agente:** WebAgent v1.0

---

## 1. ¿Qué es este sitio?

Single Page Application (SPA) de **landing page ficticia** para un Centro de Diagnóstico por Imágenes de ultra-tecnología (CDDPI). El proyecto es un demo conceptual con foco en diseño futurista, animaciones fluidas y experiencia inmersiva — orientado a transmitir precisión médica y vanguardia tecnológica.

**Es ficticio:** los nombres de médicos, matrículas y datos de contacto son inventados y no corresponden a ninguna persona o institución real.

---

## 2. Objetivo y público objetivo

**Objetivo principal:** capturar leads (solicitudes de turno) a través del formulario de contacto.

**Público objetivo:**
- Pacientes que buscan estudios de diagnóstico por imágenes de alta complejidad
- Médicos derivantes que quieren conocer el equipamiento y staff
- Aseguradoras / obras sociales evaluando convenios

**Tono visual:** dark mode absoluto (#000) con acentos en cian (#00FFFF). Estética inspirada en HUDs militares / dashboards técnicos / interfaces de scanner médico.

---

## 3. Stack tecnológico y justificación

| Tecnología | Versión | Por qué |
|-----------|---------|---------|
| **Next.js** | 14.2 (App Router) | Renderizado optimizado, image optimization, code splitting automático |
| **React** | 18.3 | Estándar del ecosistema, hooks modernos |
| **TypeScript** | 5.x | Type safety, autocompletado, menos bugs en producción |
| **Tailwind CSS** | 3.4 | Diseño rápido, bundle final mínimo, sistema de design tokens consistente |
| **framer-motion** | 11.x | Animaciones declarativas, scroll-triggered, gestos — la mejor lib del ecosistema React |
| **react-three-fiber** | 8.x | Three.js declarativo en React. Permite el modelo 3D del Hero |
| **@react-three/drei** | 9.x | Helpers para R3F (Points, OrbitControls, etc.) |
| **lucide-react** | 0.453 | Iconos minimalistas y técnicos, perfectos para la estética cian |
| **Inter** | next/font | Sans-serif moderna, optimizada vía next/font (auto self-host) |

---

## 4. Estructura de carpetas

```
CDDPI-landing-page-proyecto-ficticio/
├── app/                          # App Router de Next.js
│   ├── globals.css               # Estilos globales + utilidades Tailwind custom
│   ├── layout.tsx                # Layout raíz (metadata SEO, Inter, body)
│   └── page.tsx                  # Composición de la SPA (ensambla los componentes)
│
├── components/                   # Componentes modulares de la SPA
│   ├── Navbar.tsx                # Navegación fija con scroll detection y menú mobile
│   ├── Hero.tsx                  # Hero con react-three-fiber (point cloud cerebro) + escaneo láser
│   ├── Stats.tsx                 # Contadores animados (Tecnología de Punta)
│   ├── Services.tsx              # Grid de 4 servicios principales
│   ├── Staff.tsx                 # 'Excelencia Médica' — 4 cards con glassmorphism y filtro B/N→Cian
│   ├── Booking.tsx               # Formulario de turnos con validación cliente
│   └── Footer.tsx                # Footer con mapa OSM en modo oscuro + redes sociales
│
├── public/                       # Assets estáticos (vacío por ahora — fotos vienen de Unsplash)
│
├── package.json                  # Dependencias y scripts npm
├── tsconfig.json                 # Configuración TypeScript
├── tailwind.config.ts            # Tema custom (colores, animaciones, keyframes)
├── postcss.config.js             # Tailwind + autoprefixer
├── next.config.js                # Config Next: dominios remotos para imágenes, transpile three
├── .gitignore                    # Excluye node_modules, .next, .env, etc.
└── documentacion.md              # Este archivo
```

---

## 5. Páginas y rutas

Por ser una SPA de página única, hay un solo route:

| Ruta | Archivo | Secciones contenidas |
|------|---------|---------------------|
| `/` | `app/page.tsx` | Navbar → Hero → Stats → Services → Staff → Booking → Footer |

Toda la navegación interna usa anchors (`#servicios`, `#staff`, `#tecnologia`, `#contacto`) con scroll suave nativo del navegador (configurado vía `scroll-behavior: smooth` en `globals.css`).

---

## 6. Componentes principales

### Navbar.tsx
- Fixed top, transparente al inicio
- Al hacer scroll > 30px aplica `backdrop-blur-xl` y borde cian inferior (glassmorphism)
- Menú hamburguesa en mobile con animación de altura
- CTA "Reservar Turno" siempre visible en desktop

### Hero.tsx
**El componente más complejo del proyecto.**
- Canvas full-screen de `@react-three/fiber`
- Genera 5000 partículas distribuidas en una forma orgánica (elipsoide deformado con ruido) que simula un cerebro
- Las partículas usan `THREE.AdditiveBlending` para el efecto luminoso
- Rotación automática + "respiración" (escala que oscila sutilmente)
- Anillo orbital decorativo (torus) que también rota
- `OrbitControls` permite que el usuario arrastre el modelo (sin zoom para no romper layout)
- **Escaneo láser:** dos elementos absolutos (`.laser-line` brillante + `.laser-glow` banda amplia) animados con keyframes CSS `laser-scan` que recorren la pantalla verticalmente cada 3.5s
- Copy con stagger animation de framer-motion

### Stats.tsx
- 4 KPIs con contadores animados de 0 al valor final
- Animación con `requestAnimationFrame` y easing `easeOutCubic`
- Disparada por `useInView` de framer-motion (solo una vez)
- Cards con esquinas decorativas estilo HUD militar

### Services.tsx
- Grid 4 columnas en desktop, 2 en tablet, 1 en mobile
- Cada card: icono, código numérico (01/04, 02/04...), título, descripción, lista de estudios típicos
- Hover: gradiente sutil cian, icono escala 110%, flecha aparece desde abajo-derecha
- Stagger animation con 120ms de delay entre cards

### Staff.tsx
- Sección "Excelencia Médica" con 4 médicos ficticios
- **Glassmorphism:** `background: rgba(255,255,255,0.03)` + `backdrop-blur(20px)` + borde cian translúcido
- **Filtro B/N → Cian:** las fotos usan `filter: grayscale(100%)` por defecto. En `:hover` del wrapper se aplica `grayscale(0%) sepia(0.4) hue-rotate(140deg) saturate(4)` que tiñe la imagen a tonos cian
- Scanlines técnicas que aparecen sobre la foto al hacer hover (líneas horizontales sutiles cada 3px)
- Cada card lleva matrícula visible y link a LinkedIn

### Booking.tsx
- Formulario con 5 campos: nombre, email, teléfono, servicio (select), mensaje (textarea)
- **Validación cliente:**
  - Nombre: mínimo 3 caracteres
  - Email: regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
  - Teléfono: 8-15 dígitos (acepta espacios, guiones, paréntesis y "+")
  - Servicio: requerido
- Estados: `idle | sending | success | error`
- El envío está **simulado** con `setTimeout(1500ms)` — para producción reemplazar la lógica de `handleSubmit` por un `fetch` a un endpoint real (Formspree, SendGrid, etc.)
- Datos de contacto a la izquierda (teléfono, email, horario), formulario a la derecha

### Footer.tsx
- 3 columnas de links (Servicios / Centro / Pacientes) + columna de contacto
- **Mapa modo oscuro:** usa OpenStreetMap embebido + filtros CSS (`invert(1) hue-rotate(180deg)`) para forzar la apariencia dark
- Pin centrado con datos del centro
- 4 redes sociales con borde cian que se enciende en hover
- Barra inferior con copyright y links legales

---

## 7. SEO — decisiones y configuración

Configurado en `app/layout.tsx`:

- **title:** "CDDPI · Centro de Diagnóstico por Imágenes de Alta Tecnología"
- **description:** 158 caracteres, incluye keywords principales
- **keywords:** centro de diagnóstico, resonancia magnética, tomografía, ecografía, medicina nuclear, imágenes médicas
- **Open Graph:** title, description, type, locale (`es_AR`)
- **robots:** index + follow
- **viewport:** themeColor `#000000` para barra de navegación móvil consistente con el dark mode
- **lang="es"** en el `<html>` para correcta indexación regional

**Pendiente para producción:**
- Schema markup `MedicalOrganization` (JSON-LD)
- `sitemap.xml` y `robots.txt`
- Open Graph image 1200x630
- Verificación en Google Search Console

---

## 8. Analytics y tracking

**No instalado en este momento.** Para producción, agregar al `layout.tsx`:
- Google Analytics 4 (eventos: `page_view`, `cta_click`, `form_submit_success`)
- Meta Pixel si se hace publicidad en Meta
- Hotjar opcional para heatmaps del formulario

---

## 9. Cómo correr el proyecto

### Requisitos previos
- Node.js 18.17+ o 20+
- npm o pnpm

### Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Servidor de desarrollo
npm run dev
# → abre http://localhost:3000

# 3. Build de producción
npm run build

# 4. Servir el build
npm start

# 5. Linter
npm run lint
```

---

## 10. Deploy y hosting

Recomendación: **Vercel** (creadores de Next.js, optimización automática).

**Pasos:**
1. Subir el repo a GitHub
2. Importar en https://vercel.com → Add New Project
3. Vercel detecta Next.js automáticamente — sin configuración adicional
4. Cada push a `main` despliega automáticamente

**Alternativas:**
- Netlify (similar a Vercel)
- DigitalOcean App Platform (si se prefiere control total)
- Self-hosted con `next start` detrás de Nginx

---

## 11. Mantenimiento (guía para el cliente)

### Cambiar datos de los médicos
Editar el array `DOCTORS` en `components/Staff.tsx`. Cada objeto necesita:
- `name`, `specialty`, `license`, `bio`
- `photo`: URL de imagen pública (o reemplazar por archivo local en `/public`)

### Cambiar datos de contacto
- Footer: editar `components/Footer.tsx` (sección "Contacto")
- Booking: editar `components/Booking.tsx` (lista de contacto rápido)
- Mapa: cambiar el `bbox` de la URL del iframe en `Footer.tsx` para mover la ubicación

### Cambiar copy del Hero
- Editar el `<h1>` y `<p>` en `components/Hero.tsx`

### Conectar el formulario a un email real
Editar `handleSubmit` en `components/Booking.tsx`:
```ts
const response = await fetch('https://formspree.io/f/TU_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  body: JSON.stringify(form),
});
if (!response.ok) throw new Error('Form submission failed');
```

---

## 12. Decisiones de diseño y copy

### Dark mode absoluto + cian
Justificación: el sector médico-tecnológico está saturado de webs blancas/celestes. El dark mode con cian neón posiciona al centro como vanguardista y diferenciado. El cian (#00FFFF) además remite al "scanner" / "interfaz de máquina médica" inconscientemente.

### Point cloud en lugar de modelo 3D realista
Razones técnicas:
1. **Sin dependencias externas:** no requiere descargar `.glb` ni preocuparse por CDN/CORS
2. **Performance:** 5000 puntos renderizan más rápido que un modelo poligonal
3. **Estética coherente:** el efecto de partículas refuerza la idea de "datos / información digital", más alineado con el concepto del centro
4. **Robustez:** si el modelo 3D falla, el sitio no se rompe — siempre habrá algo en pantalla

### Filtro B/N en fotos de staff
La conversión a cian en hover crea un momento "wow" que invita a interactuar. El B/N inicial unifica visualmente las 4 fotos (que vienen de fuentes distintas) y mantiene la paleta limpia.

### Validación cliente sin librería
Para 5 campos no se justifica agregar `react-hook-form` o `zod`. La validación inline en ~30 líneas es suficiente y más performante.

---

## 13. Errores frecuentes y soluciones

### "Module not found: Can't resolve 'three'"
Falta correr `npm install`.

### "Hydration error" en el Hero
El Canvas de R3F debe cargar solo en cliente. El componente ya usa `'use client'` — si aparece el error, verificar que no esté siendo importado en un Server Component sin marcarlo.

### Imágenes de Unsplash no cargan
Las URLs deben estar en el array `remotePatterns` de `next.config.js` (ya configurado).

### El escaneo láser no se ve
Verificar que el contenedor padre tenga `position: relative` y `overflow: hidden`. Las clases `.laser-line` y `.laser-glow` requieren un padre posicionado.

---

## Changelog

### 2026-04-25 — Inicialización del proyecto
- Proyecto creado con WebAgent v1.0
- Stack: Next.js 14 (App Router) + React 18 + TypeScript + Tailwind 3.4 + framer-motion 11 + react-three-fiber 8
- Componentes implementados: Navbar, Hero (3D point cloud + escaneo láser), Stats (contadores animados), Services (grid 4 cols), Staff (glassmorphism + filtro B/N→cian), Booking (formulario con validación), Footer (mapa OSM dark + redes)
- Tema visual: dark mode absoluto (#000) + acento cian (#00FFFF)
- Tipografía: Inter cargada vía `next/font`
- SEO básico configurado en `metadata` de `layout.tsx`
- Responsive: mobile (375px) → tablet (768px) → desktop (1280px)
- documentacion.md generado automáticamente
