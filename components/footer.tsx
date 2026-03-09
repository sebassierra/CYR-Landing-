"use client"

import Image from "next/image"
import { Phone, Mail, MapPin } from "lucide-react"

const WA_LINK =
  "https://wa.me/573108986466?text=Hola,%20estoy%20buscando%20una%20asesor%C3%ADa.%20Mi%20nombre%20es%20X%20y%20soy%20administrador%20en%20la%20unidad%20Y"

const footerLinks = {
  servicios: [
    "Mantenimiento de Fachadas",
    "Impermeabilización",
    "Intervenciones Estructurales y Obra Blanca",
    "Emergencias en Redes Hidráulicas",
    "Montaje de Techos",
    "Corrección de Humedades",
  ],
  empresa: [
    { label: "Quiénes Somos", href: "#nosotros" },
    { label: "Portafolio", href: "#portafolio" },
    { label: "Aliados", href: "#aliados" },
    { label: "Contacto", href: "#contacto" },
  ],
  legal: [
    { label: "Política de Privacidad", href: "#" },
    { label: "Términos de Servicio", href: "#" },
  ],
}

export function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer
      className="pt-16 pb-8 border-t"
      style={{ backgroundColor: "oklch(0.08 0 0)", borderColor: "rgba(255,255,255,0.08)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          {/* Brand */}
          <div className="lg:col-span-1">
            {/* Sello de poder */}
            <div className="mb-6 inline-block rounded-xl bg-white/95 p-3 shadow-md">
              <Image
                src="https://isazareformas.com/images/Logo-Isaza.png"
                alt="CYR Isaza Reformas – Ingeniería Civil"
                width={220}
                height={160}
                className="object-contain h-36 w-auto"
              />
            </div>
            <p className="text-sm font-sans text-slate-300 leading-relaxed mb-5">
              Construcciones y Reformas Isaza S.A.S. — Más de 20 años de
              experiencia en ingeniería civil en Colombia.
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href="tel:+573147639029"
                className="flex items-center gap-2 text-sm font-sans text-slate-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                +57 314 7639029
              </a>
              <a
                href="mailto:gerencia@isazareformas.com"
                className="flex items-center gap-2 text-sm font-sans text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                gerencia@isazareformas.com
              </a>
              <span className="flex items-center gap-2 text-sm font-sans text-slate-300">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                Medellín, Antioquia, Colombia
              </span>
            </div>
          </div>

          {/* Servicios */}
          <div>
            <h3
              className="text-xs font-sans font-bold uppercase tracking-widest mb-4"
              style={{ color: "var(--brand-terracota)" }}
            >
              Servicios
            </h3>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.servicios.map((s) => (
                <li key={s}>
                  <span className="text-sm font-sans text-slate-300 cursor-default">
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h3
              className="text-xs font-sans font-bold uppercase tracking-widest mb-4"
              style={{ color: "var(--brand-terracota)" }}
            >
              Empresa
            </h3>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.empresa.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => handleNav(item.href)}
                    className="text-sm font-sans text-slate-300 hover:text-white transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA block */}
          <div>
            <h3
              className="text-xs font-sans font-bold uppercase tracking-widest mb-4"
              style={{ color: "var(--brand-terracota)" }}
            >
              ¿Listo para empezar?
            </h3>
            <p className="text-sm font-sans text-slate-300 leading-relaxed mb-4">
              Contacta un ingeniero para recibir asesoría.
            </p>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-3 rounded text-sm font-semibold text-white transition-all hover:opacity-90"
              style={{ backgroundColor: "var(--brand-verde)" }}
            >
              Asesoría
            </a>
            <div className="mt-6">
              <p className="text-xs font-sans text-white/35 leading-snug">
                NIT: 900862427-4 · Registro Cámara de Comercio de Medellín
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-sans text-white/35 text-center sm:text-left">
            © {new Date().getFullYear()} Construcciones y Reformas Isaza S.A.S. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-5">
            {footerLinks.legal.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-xs font-sans text-white/35 hover:text-white/60 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
