import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Services() {
  return (
    <section id="productos" className="py-24 bg-[#FDF4E7]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#D4873A] text-sm font-semibold tracking-widest uppercase mb-3 block">
            Lo Que Ofrecemos
          </span>
          <h2
            className="text-4xl md:text-5xl font-semibold text-[#2C1A0E] mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Productos & Servicios
          </h2>
          <p className="text-[#7A6A60] text-lg max-w-2xl mx-auto">
            Todo lo que tu mascota necesita para vivir feliz, sana y llena de amor.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-52 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A0E]/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="bg-[#D4873A] text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Disponible
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3
                  className="text-xl font-semibold text-[#2C1A0E] mb-3"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {service.title}
                </h3>
                <p className="text-[#7A6A60] text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
