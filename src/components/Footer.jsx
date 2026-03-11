import { siteConfig } from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Productos', href: '#productos' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Ubicación', href: '#ubicacion' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#2C1A0E] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-3xl">🐾</span>
              <div>
                <p
                  className="text-xl font-semibold leading-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Pet Home Love
                </p>
                <p className="text-[#F5C485] text-xs tracking-wider uppercase">
                  Tienda de Mascotas
                </p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Porque tu mascota merece lo mejor. Amor, cuidado y calidad para
              tus compañeros peludos en el corazón de Panamá.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Navegación
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-[#F5C485] transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Contacto
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-[#D4873A] mt-0.5">📍</span>
                <div>
                  <p className="text-white/80 text-sm">{siteConfig.location.address}</p>
                  <p className="text-white/60 text-sm">{siteConfig.location.city}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#D4873A] mt-0.5">📞</span>
                <p className="text-white/60 text-sm">Número por confirmar</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#D4873A] mt-0.5">🕐</span>
                <p className="text-white/60 text-sm">Horario por confirmar</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs text-center md:text-left">
            © {year} Tienda Pet Home Love. Todos los derechos reservados.
          </p>
          <p className="text-white/40 text-xs text-center md:text-right">
            Desarrollado por{' '}
            <a
              href={siteConfig.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4873A] hover:text-[#F5C485] transition-colors"
            >
              {siteConfig.developer}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
