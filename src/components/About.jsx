import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-[#FDF4E7]">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative overflow-hidden isolate rounded-3xl shadow-2xl" style={{ WebkitTransform: 'translateZ(0)' }}>
            <img
              src={siteConfig.images.about}
              alt="Mascotas felices"
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A0E]/40 to-transparent" />
          </div>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-3"
          >
            <span className="text-4xl">🐾</span>
            <div>
              <p className="text-[#2C1A0E] font-semibold text-sm leading-tight">Hecho con</p>
              <p className="text-[#D4873A] font-bold text-lg leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                Mucho Amor
              </p>
            </div>
          </motion.div>

          {/* Decorative element */}
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#D4873A]/20 rounded-full blur-2xl" />
        </motion.div>

        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block text-[#D4873A] text-sm font-semibold tracking-widest uppercase mb-4">
            ¿Quiénes Somos?
          </span>
          <h2
            className="text-4xl md:text-5xl font-semibold text-[#2C1A0E] leading-tight mb-6"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Un hogar lleno de
            <br />
            <em className="text-[#D4873A] not-italic">amor y cuidado</em>
          </h2>
          <p className="text-[#7A6A60] text-lg leading-relaxed mb-6">
            En <strong className="text-[#2C1A0E]">Tienda Pet Home Love</strong>, creemos que
            las mascotas son parte de la familia. Por eso, en nuestra tienda ubicada en
            Calle Pino, Panamá, te ofrecemos todo lo que necesitas para hacer feliz a
            tu compañero peludo, emplumado o escamado.
          </p>
          <p className="text-[#7A6A60] text-lg leading-relaxed mb-8">
            Desde alimentos balanceados hasta accesorios de moda, nuestro objetivo es
            brindarte productos de calidad con la calidez y atención personal que mereces.
            Somos una tienda de barrio, pero con el corazón de toda una comunidad de
            amantes de los animales.
          </p>

          <div className="flex flex-wrap gap-4">
            {[
              { icon: '📍', text: 'Calle Pino, Panamá' },
              { icon: '🐶', text: 'Todas las especies' },
              { icon: '💚', text: 'Atención con amor' },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-2 bg-white border border-[#D4873A]/20 px-4 py-2 rounded-full text-sm text-[#2C1A0E] font-medium"
              >
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
