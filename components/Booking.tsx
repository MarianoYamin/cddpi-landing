/**
 * @archivo    Booking.tsx
 * @modulo     Sistema de Turnos
 * @descripcion Formulario de contacto para solicitud de turnos. Incluye
 *              validación básica del lado cliente (campos requeridos, formato
 *              de email, longitud de teléfono) y feedback visual de error/éxito.
 *              No envía a backend — al ser landing, simula el envío con timeout
 *              y muestra mensaje de confirmación. La integración con un endpoint
 *              real (Formspree, SendGrid, etc.) se puede agregar en handleSubmit.
 * @dependencias framer-motion, lucide-react
 * @version    1.0.0
 * @actualizado 2026-04-25
 */

'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Calendar, Phone, Mail, User } from 'lucide-react';

// ── Servicios disponibles para seleccionar en el formulario ──────────
const SERVICE_OPTIONS = [
  'Resonancia Magnética 3T',
  'Tomografía Multislice',
  'Ecografía Doppler',
  'Medicina Nuclear (PET-CT)',
  'Radiología General',
  'Otro',
];

// ── Tipo del estado del formulario ──────────────────────────────────
type FormState = {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

// ── Validación de email — regex simple pero efectiva ─────────────────
const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// ── Validación de teléfono — 8 a 15 dígitos numéricos con espacios/guiones ─
const isValidPhone = (phone: string) => {
  const cleaned = phone.replace(/[\s-+()]/g, '');
  return /^\d{8,15}$/.test(cleaned);
};

export default function Booking() {
  // Ref para animación de entrada al viewport
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  // Estado del formulario y feedback al usuario
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>(
    'idle'
  );

  // Actualiza un campo del formulario y limpia su error si lo había
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  // Valida todos los campos antes de enviar — devuelve true si todo OK
  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 3) {
      newErrors.fullName = 'Ingresá tu nombre completo';
    }
    if (!form.email.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!isValidEmail(form.email)) {
      newErrors.email = 'Email inválido';
    }
    if (!form.phone.trim()) {
      newErrors.phone = 'El teléfono es obligatorio';
    } else if (!isValidPhone(form.phone)) {
      newErrors.phone = 'Teléfono inválido (8-15 dígitos)';
    }
    if (!form.service) {
      newErrors.service = 'Seleccioná un servicio';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Maneja el submit — valida y "envía" (simulado)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    // Simulación de envío. En producción reemplazar por fetch a un endpoint real.
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus('success');
      setForm({
        fullName: '',
        email: '',
        phone: '',
        service: '',
        message: '',
      });
      // Volvemos al estado idle después de mostrar el éxito
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contacto" className="relative py-28 px-6 lg:px-12 overflow-hidden">
      {/* Línea cian decorativa superior */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 divider-cyan" />

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-5 gap-12">
          {/* ── Columna izquierda: copy + datos de contacto ────── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <span className="tag-cyan mb-4">Reservar Turno</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4 leading-tight">
              Tu diagnóstico,{' '}
              <span className="text-cyan text-glow-cyan">a un paso</span>
            </h2>
            <p className="text-white/50 mb-12 leading-relaxed">
              Completá el formulario y nuestro equipo te contactará en menos de
              4 horas hábiles para confirmar tu turno.
            </p>

            {/* Datos de contacto rápido */}
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-cyan/30 text-cyan flex-shrink-0">
                  <Phone size={16} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">
                    Teléfono
                  </div>
                  <a
                    href="tel:+5403515551234"
                    className="text-white hover:text-cyan transition"
                  >
                    +54 351 555-1234
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-cyan/30 text-cyan flex-shrink-0">
                  <Mail size={16} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">
                    Email
                  </div>
                  <a
                    href="mailto:turnos@cddpi.com.ar"
                    className="text-white hover:text-cyan transition"
                  >
                    turnos@cddpi.com.ar
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-cyan/30 text-cyan flex-shrink-0">
                  <Calendar size={16} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">
                    Horario
                  </div>
                  <p className="text-white">Lun a Vie · 7:00 a 21:00</p>
                  <p className="text-white/50 text-sm">Sábados · 8:00 a 14:00</p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* ── Columna derecha: formulario ─────────────────────── */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 glass-card p-8 lg:p-10 space-y-5"
            noValidate
          >
            {/* Nombre */}
            <Field
              icon={User}
              label="Nombre completo"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              error={errors.fullName}
              placeholder="Ej: María García"
            />

            {/* Grid email + teléfono */}
            <div className="grid sm:grid-cols-2 gap-5">
              <Field
                icon={Mail}
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
                placeholder="tu@email.com"
              />
              <Field
                icon={Phone}
                label="Teléfono"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                error={errors.phone}
                placeholder="+54 351 ..."
              />
            </div>

            {/* Servicio (select) */}
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-white/50 mb-2">
                Estudio requerido
              </label>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className="input-tech appearance-none cursor-pointer"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2300FFFF' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 1rem center',
                  paddingRight: '2.5rem',
                }}
              >
                <option value="" className="bg-black">
                  Seleccionar...
                </option>
                {SERVICE_OPTIONS.map((s) => (
                  <option key={s} value={s} className="bg-black">
                    {s}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.service}
                </p>
              )}
            </div>

            {/* Mensaje (opcional) */}
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-white/50 mb-2">
                Mensaje (opcional)
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                className="input-tech resize-none"
                placeholder="Detalles adicionales, indicación médica, obra social, etc."
              />
            </div>

            {/* Botón envío */}
            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-cyan w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'sending' ? (
                <>Enviando...</>
              ) : (
                <>
                  Solicitar Turno <Send size={14} />
                </>
              )}
            </button>

            {/* Mensajes de éxito / error */}
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-cyan text-sm pt-2"
              >
                <CheckCircle2 size={16} />
                Solicitud recibida. Te contactaremos a la brevedad.
              </motion.div>
            )}
            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-red-400 text-sm pt-2"
              >
                <AlertCircle size={16} />
                Hubo un problema. Intentá de nuevo o llamanos.
              </motion.div>
            )}

            <p className="text-[10px] text-white/30 leading-relaxed pt-2">
              Al enviar este formulario aceptás nuestra política de privacidad.
              Tus datos están protegidos y no se comparten con terceros.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

// ── Subcomponente: campo de input genérico con icono y error ────────────
// Aislamos la repetición de markup para mantener el formulario legible.
function Field({
  icon: Icon,
  label,
  name,
  value,
  onChange,
  error,
  type = 'text',
  placeholder,
}: {
  icon: React.ElementType;
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-widest text-white/50 mb-2">
        {label}
      </label>
      <div className="relative">
        <Icon
          size={14}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan/50 pointer-events-none"
        />
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="input-tech pl-11"
        />
      </div>
      {error && (
        <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );
}
