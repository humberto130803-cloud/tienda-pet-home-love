import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Promo() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden isolate rounded-[2.5rem] bg-[#2C1A0E]"
          style={{ WebkitTransform: 'translateZ(0)' }}
        >
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url('${siteConfig.images.cta}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2C1A0E] via-[#2C1A0E]/90 to-transparent" />

          {/* Decorative elements */}
          <div className="absolute top-8 right-12 text-6xl opacity-20">🐾</div>
          <div className="absolute bottom-8 right-24 text-4xl opacity-10">🐕</div>
          <div className="absolute top-1/2 right-8 text-3xl opacity-10 -translate-y-1/2">🐈</div>

          <div className="relative py-16 px-10 md:px-16 md:max-w-2xl">
            <span className="inline-block bg-[#D4873A]/20 border border-[#D4873A]/40 text-[#F5C485] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6">
              ¡Oferta Especial!
            </span>
            <h2
              className="text-4xl md:text-5xl font-semibold text-white mb-4 leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Tu primera visita,
              <br />
              <em className="text-[#F5C485] not-italic">llena de sorpresas</em>
            </h2>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              Visítanos en Calle Pino y descubre las promociones especiales que tenemos
              para los nuevos clientes. ¡Porque cada mascota merece ser bienvenida con amor!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 bg-[#D4873A] hover:bg-[#F5C485] hover:text-[#2C1A0E] text-white px-8 py-4 rounded-full font-semibold transition-all duration-300"
              >
                <span>Contáctanos</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#ubicacion"
                className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-[#F5C485] text-white hover:text-[#F5C485] px-8 py-4 rounded-full font-medium transition-all duration-300"
              >
                <span>📍 Ver Ubicación</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
