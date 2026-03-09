"use client"

import { Phone, Mail, MapPin, Clock } from "lucide-react"

const contactInfo = [
  {
    icon: Phone,
    label: "Teléfono / WhatsApp",
    value: "+57 314 7639029",
    href: "tel:+573147639029",
  },
  {
    icon: Mail,
    label: "Correo Electrónico",
    value: "gerencia@isazareformas.com",
    href: "mailto:gerencia@isazareformas.com",
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Medellín, Antioquia, Colombia",
    href: "#",
  },
  {
    icon: Clock,
    label: "Horario de Atención",
    value: "Lunes a Viernes de 8:00 am a 5:00 pm",
    href: "#",
  },
]

const WA_LINK =
  "https://wa.me/573108986466?text=Hola,%20estoy%20buscando%20una%20asesor%C3%ADa.%20Mi%20nombre%20es%20X%20y%20soy%20administrador%20en%20la%20unidad%20Y"

export function ContactoSection() {
  return (
    <section
      id="contacto"
      className="py-20 lg:py-28"
      style={{ backgroundColor: "var(--surface-dark)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-4 mb-4">
            <div
              className="w-10 h-0.5"
              style={{ backgroundColor: "var(--brand-terracota)" }}
            />
            <span
              className="text-sm font-sans font-semibold tracking-widest uppercase"
              style={{ color: "var(--brand-terracota)" }}
            >
              Contacto
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight text-balance mb-6">
            Hablemos sobre su próximo proyecto
          </h2>
          <p className="font-sans text-white/70 leading-relaxed mb-10">
            Contáctenos para una evaluación técnica sin costo de su inmueble.
            Nuestro equipo de ingenieros está listo para atenderle.
          </p>

          {/* Contact info */}
          <div className="flex flex-col gap-5 mb-10">
            {contactInfo.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-start gap-4 group"
                  aria-label={item.label}
                >
                  <div
                    className="w-10 h-10 rounded shrink-0 flex items-center justify-center"
                    style={{ backgroundColor: "var(--brand-terracota)" }}
                  >
                    <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-sans text-white/50 uppercase tracking-wider mb-0.5">
                      {item.label}
                    </div>
                    <div className="font-sans font-semibold text-white group-hover:text-white/80 transition-colors">
                      {item.value}
                    </div>
                  </div>
                </a>
              )
            })}
          </div>

          {/* WhatsApp CTA */}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full py-4 rounded text-base font-bold text-white transition-all hover:opacity-90"
            style={{ backgroundColor: "var(--brand-verde)" }}
          >
            Solicitar Asesoría por WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
