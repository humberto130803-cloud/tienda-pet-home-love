import { motion } from 'framer-motion'

const items = [
  { icon: '🐾', text: 'Amor por los Animales' },
  { icon: '✨', text: 'Productos de Calidad' },
  { icon: '💛', text: 'Atención Personalizada' },
  { icon: '🏠', text: 'Tu Tienda de Barrio' },
  { icon: '🌿', text: 'Bienestar Natural' },
]

export default function TrustBar() {
  return (
    <section className="bg-[#2C1A0E] py-5 overflow-hidden">
      <div className="flex gap-12 items-center animate-[scroll_20s_linear_infinite] whitespace-nowrap w-max">
        {[...items, ...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-3 text-white/70 shrink-0">
            <span className="text-xl">{item.icon}</span>
            <span className="text-sm font-medium tracking-wide uppercase">{item.text}</span>
            <span className="text-[#D4873A] mx-2">◆</span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
    </section>
  )
}
