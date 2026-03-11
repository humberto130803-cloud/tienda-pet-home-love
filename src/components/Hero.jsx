import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)', minHeight: '100dvh' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${siteConfig.images.hero}')` }}
      />
      {/* Warm overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2C1A0E]/80 via-[#2C1A0E]/60 to-[#D4873A]/40" />

      {/* Decorative paw prints */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {['top-20 right-20', 'bottom-40 left-16', 'top-1/2 right-12', 'top-1/3 left-8'].map(
          (pos, i) => (
            <motion.span
              key={i}
              className={`absolute text-4xl opacity-10 ${pos}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.08, scale: 1 }}
              transition={{ delay: i * 0.4 + 1, duration: 0.8 }}
            >
              🐾
            </motion.span>
          )
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-32 min-h-[100dvh]">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-[#D4873A]/20 border border-[#D4873A]/40 text-[#F5C485] px-4 py-2 rounded-full text-sm font-medium mb-8 backdrop-blur-sm"
        >
          <span>🐾</span>
          <span>Tu Tienda de Mascotas en Panamá</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-semibold text-white leading-tight mb-6 max-w-4xl"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Porque tu mascota
          <br />
          <em className="text-[#F5C485] not-italic">merece lo mejor</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg md:text-xl text-white/80 max-w-2xl mb-10 leading-relaxed"
        >
          Alimentos premium, accesorios, juguetes y todo el amor que tu
          compañero peludo necesita — todo en un solo lugar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <a
            href="#productos"
            className="bg-[#D4873A] hover:bg-[#F5C485] hover:text-[#2C1A0E] text-white px-8 py-4 rounded-full text-base font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Ver Productos
          </a>
          <a
            href="#nosotros"
            className="border border-white/40 hover:border-[#F5C485] text-white hover:text-[#F5C485] px-8 py-4 rounded-full text-base font-medium transition-all duration-300 backdrop-blur-sm"
          >
            Conoce la Tienda
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-white/40 text-xs tracking-widest uppercase">Desliza</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-5 h-8 border border-white/20 rounded-full flex justify-center pt-1.5"
          >
            <div className="w-1 h-2 bg-white/40 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
