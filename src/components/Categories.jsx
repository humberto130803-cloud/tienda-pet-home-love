import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Categories() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[#D4873A] text-sm font-semibold tracking-widest uppercase mb-3 block">
            Para Todos
          </span>
          <h2
            className="text-4xl md:text-5xl font-semibold text-[#2C1A0E]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            ¿Qué tipo de mascota tienes?
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {siteConfig.categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="group bg-[#FDF4E7] hover:bg-[#2C1A0E] border border-[#D4873A]/10 rounded-3xl p-8 text-center cursor-pointer transition-all duration-300 shadow-sm hover:shadow-xl"
            >
              <div className="text-5xl mb-4 transition-transform duration-300 group-hover:scale-110 block">
                {cat.emoji}
              </div>
              <h3
                className="text-xl font-semibold text-[#2C1A0E] group-hover:text-white mb-2 transition-colors duration-300"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {cat.name}
              </h3>
              <p className="text-[#7A6A60] group-hover:text-white/70 text-sm transition-colors duration-300">
                {cat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
