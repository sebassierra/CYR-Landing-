import {
  Building2,
  Droplets,
  HardHat,
  Waves,
  Wrench,
  Zap,
} from "lucide-react"

const services = [
  {
    icon: Building2,
    title: "Mantenimiento Integral de Fachadas",
    description:
      "Diagnóstico, reparación, impermeabilización y aplicación de pintura para fachadas en edificios residenciales y comerciales. Aplicamos sistemas de pintura Pintuco certificados para máxima durabilidad.",
  },
  {
    icon: Droplets,
    title: "Impermeabilización de Terrazas y Cubiertas",
    description:
      "Soluciones de impermeabilización y aislamiento térmico de cubiertas con membrana PVC y sistemas bicapa Fiberglass Colombia. Eliminamos filtraciones en terrazas y cubiertas transitables o no transitables.",
  },
  {
    icon: HardHat,
    title: "Intervenciones Estructurales y Obra Blanca",
    description:
      "Repotenciación estructural, construcción en mampostería, pañetes, acabados en estuco y pintura para interiores. Acompañamiento de ingenieros en cada proyecto.",
  },
  {
    icon: Waves,
    title: "Atención de emergencias en redes hidráulicas",
    description:
      "Respuesta rápida ante emergencias en redes hidráulicas, sanitarias y aguas negras. Equipo de profesionales disponible para minimizar daños en la propiedad horizontal cuando la emergencia ocurre inesperadamente.",
  },
  {
    icon: Wrench,
    title: "Montaje y Mantenimiento de Techos",
    description:
      "Instalación, reparación y mantenimiento preventivo de cubiertas metálicas, tejas y estructuras de techo con materiales de primera calidad.",
  },
  {
    icon: Zap,
    title: "Corrección de Humedades y Plomería",
    description:
      "Identificación y corrección definitiva de humedades internas y externas. Intervenciones en redes hidráulicas y sanitarias con plomería especializada.",
  },
]

export function ServiciosSection() {
  return (
    <section
      id="servicios"
      className="py-20 lg:py-28"
      style={{ backgroundColor: "var(--surface-muted)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-4 mb-4">
            <div
              className="w-10 h-0.5"
              style={{ backgroundColor: "var(--brand-terracota)" }}
            />
            <span
              className="text-sm font-sans font-semibold tracking-widest uppercase"
              style={{ color: "var(--brand-terracota)" }}
            >
              Servicios
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground leading-tight text-balance mb-4">
            Soluciones de ingeniería para cada necesidad
          </h2>
          <p className="font-sans text-muted-foreground leading-relaxed">
            Ofrecemos un portafolio completo de servicios técnicos respaldados
            por más de 20 años de experiencia y un equipo multidisciplinario
            certificado.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <article
                key={service.title}
                className="bg-white rounded p-6 shadow-sm border border-border group hover:shadow-md transition-shadow flex flex-col gap-4"
              >
                {/* Number + Icon row */}
                <div className="flex items-center justify-between">
                  <div
                    className="w-12 h-12 rounded flex items-center justify-center transition-colors"
                    style={{ backgroundColor: "var(--brand-terracota)", opacity: 0.9 }}
                  >
                    <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                  </div>
                  <span
                    className="font-serif font-bold text-4xl leading-none"
                    style={{ color: "var(--brand-terracota)", opacity: 0.12 }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif font-bold text-lg text-foreground mb-2 leading-snug">
                    {service.title}
                  </h3>
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div
                  className="mt-auto h-0.5 w-0 group-hover:w-full transition-all duration-300 rounded"
                  style={{ backgroundColor: "var(--brand-verde)" }}
                />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
