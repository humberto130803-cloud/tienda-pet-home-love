import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Location() {
  const { location, hours } = siteConfig

  return (
    <section id="ubicacion" className="py-24 bg-[#FDF4E7]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#D4873A] text-sm font-semibold tracking-widest uppercase mb-3 block">
            Encuéntranos
          </span>
          <h2
            className="text-4xl md:text-5xl font-semibold text-[#2C1A0E]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            ¿Dónde estamos?
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Store photo + info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Map area */}
            <div className="relative overflow-hidden isolate rounded-3xl shadow-lg" style={{ WebkitTransform: 'translateZ(0)' }}>
              <img
                src="/store-location.jpg"
                alt="Zona de la tienda en Calle Pino, Panamá"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A0E]/40 to-transparent" />
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-3 flex items-center gap-2 shadow">
                <span className="text-xl">📍</span>
                <div>
                  <p className="text-[#2C1A0E] font-semibold text-sm">{location.address}</p>
                  <p className="text-[#7A6A60] text-xs">{location.city}</p>
                </div>
              </div>
            </div>

            {/* Contact details */}
            <div className="bg-white rounded-3xl p-8 border border-[#D4873A]/10 shadow-sm">
              <h3
                className="text-2xl font-semibold text-[#2C1A0E] mb-6"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Información de Contacto
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#D4873A]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📍</span>
                  </div>
                  <div>
                    <p className="font-medium text-[#2C1A0E]">Dirección</p>
                    <p className="text-[#7A6A60] text-sm">{location.address}</p>
                    <p className="text-[#7A6A60] text-sm">{location.city}, {location.country}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#D4873A]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📞</span>
                  </div>
                  <div>
                    <p className="font-medium text-[#2C1A0E]">Teléfono / WhatsApp</p>
                    <p className="text-[#7A6A60] text-sm">Por confirmar — Visítanos en tienda</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#D4873A]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">🕐</span>
                  </div>
                  <div>
                    <p className="font-medium text-[#2C1A0E] mb-1">Horario</p>
                    <p className="text-[#7A6A60] text-sm italic">Horarios por confirmar con el negocio</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Hours + Map embed */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Google Map embed */}
            <div className="rounded-3xl overflow-hidden shadow-lg h-72">
              <iframe
                title="Ubicación Tienda Pet Home Love"
                src={`https://maps.google.com/maps?q=${location.mapQuery}&t=m&z=15&ie=UTF8&output=embed`}
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Hours card */}
            <div className="bg-[#2C1A0E] rounded-3xl p-8 text-white">
              <h3
                className="text-2xl font-semibold mb-6 flex items-center gap-3"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                <span className="text-[#F5C485]">🕐</span>
                Horario de Atención
              </h3>
              <div className="space-y-3">
                {hours.map((h, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-white/10 last:border-0">
                    <span className="text-white/80 text-sm">{h.day}</span>
                    <span className="text-[#F5C485] text-sm font-medium">{h.time}</span>
                  </div>
                ))}
              </div>
              <p className="text-white/40 text-xs mt-4 italic">
                * Horarios sujetos a confirmación con el negocio
              </p>
            </div>

            {/* Directions CTA */}
            <a
              href={`https://maps.google.com/?q=${location.mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#D4873A] hover:bg-[#F5C485] hover:text-[#2C1A0E] text-white rounded-2xl py-4 px-6 font-semibold transition-all duration-300 w-full"
            >
              <span>📍</span>
              <span>Cómo llegar</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
