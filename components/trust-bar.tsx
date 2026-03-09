import { Award, Building2, Handshake, Users } from "lucide-react"

const stats = [
  {
    icon: Award,
    value: "+15 Años",
    label: "de Experiencia",
  },
  {
    icon: Building2,
    value: "+100",
    label: "Unidades Residenciales Atendidas",
  },
  {
    icon: Handshake,
    value: "Aliados",
    label: "de Pintuco y Fiberglass Colombia",
  },
  {
    icon: Users,
    value: "+10 Años",
    label: "de Fidelidad con Clientes",
  },
]

export function TrustBar() {
  return (
    <section
      className="py-0"
      style={{ backgroundColor: "var(--brand-terracota)" }}
      aria-label="Indicadores de confianza"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/20">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="flex flex-col sm:flex-row items-center sm:items-start gap-3 py-7 px-5 text-white"
              >
                <div className="shrink-0 w-10 h-10 rounded bg-white/15 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <div className="text-center sm:text-left">
                  <div className="font-serif font-bold text-xl leading-tight">
                    {stat.value}
                  </div>
                  <div className="text-white/80 text-xs font-sans leading-snug mt-0.5">
                    {stat.label}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
