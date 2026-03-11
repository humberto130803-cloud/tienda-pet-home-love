import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section id="contacto" className="py-24 bg-[#FDF4E7]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden isolate rounded-[2.5rem] bg-gradient-to-br from-[#D4873A] to-[#A0522D] text-white text-center py-20 px-8"
          style={{ WebkitTransform: 'translateZ(0)' }}
        >
          {/* Background decoration */}
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-[#2C1A0E]/20 rounded-full blur-3xl" />

          {/* Floating paws */}
          {['top-8 left-12', 'bottom-8 right-16', 'top-1/2 left-8', 'top-12 right-12'].map(
            (pos, i) => (
              <span key={i} className={`absolute text-3xl opacity-10 ${pos}`}>🐾</span>
            )
          )}

          <div className="relative">
            <span className="text-5xl mb-6 block">🐾</span>
            <h2
              className="text-4xl md:text-6xl font-semibold mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              ¿Listo para hacer feliz
              <br />a tu mascota?
            </h2>
            <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Visítanos en Calle Pino, Panamá, o escríbenos para saber más sobre nuestros
              productos y cómo podemos ayudarte a cuidar a tu compañero peludo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#ubicacion"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#D4873A] hover:bg-[#FDF4E7] px-8 py-4 rounded-full font-bold transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span>📍</span>
                <span>Ver Ubicación</span>
              </a>
              <a
                href="#productos"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/60 hover:border-white text-white px-8 py-4 rounded-full font-semibold transition-all duration-300"
              >
                Ver Productos
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
