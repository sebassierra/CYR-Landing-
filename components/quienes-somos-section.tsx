import Image from "next/image"
import { CheckCircle } from "lucide-react"

const pillars = [
  "Compromiso con cada proyecto",
  "Honradez en cada proceso",
  "Excelencia técnica garantizada",
  "Equipo multidisciplinario certificado",
]

export function QuienesSomosSection() {
  return (
    <section id="nosotros" className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-4">
          <div
            className="w-10 h-0.5"
            style={{ backgroundColor: "var(--brand-terracota)" }}
          />
          <span
            className="text-sm font-sans font-semibold tracking-widest uppercase"
            style={{ color: "var(--brand-terracota)" }}
          >
            Quiénes Somos
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground leading-tight text-balance mb-6">
              Una firma de ingeniería con más de{" "}
              <span style={{ color: "var(--brand-terracota)" }}>
                15 años
              </span>{" "}
              transformando estructuras
            </h2>

            <div className="space-y-5 font-sans text-muted-foreground leading-relaxed text-base">
              <p>
                Somos una firma de ingeniería con 15 años de experiencia y un
                portafolio integral que nos convierte en aliados estratégicos de
                administraciones, constructores y propietarios. Hemos atendido
                más de 100 unidades residenciales y contamos con clientes fieles
                por más de una década, respaldo que certifica la calidad de
                nuestro trabajo.
              </p>
              <p>
                Aunque C&R Isaza S.A.S. se constituyó formalmente en 2015,
                nuestro Gerente y Representante Legal, el Sr.{" "}
                <strong className="text-foreground font-semibold">
                  Eliecer Isaza Agudelo
                </strong>
                , aporta una trayectoria de más de 20 años liderando,
                supervisando y ejecutando obras civiles de alto nivel, resolviendo
                los retos más exigentes de la industria con solvencia técnica y
                criterio profesional.
              </p>
              <p>
                Nuestro diferencial es el equipo multidisciplinario: contamos con
                ingenieros a tiempo completo, especialistas en Geotecnia,
                Hidráulica y Estructuras, Área de Gestión de Seguridad Social y
                un Coordinador de Alturas que acompaña cada proceso conforme a la
                normativa vigente. Esto nos permite ofrecer una respuesta técnica
                integral, desde el diagnóstico hasta los acabados finales.
              </p>
            </div>

            {/* Pillars */}
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {pillars.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <CheckCircle
                    className="w-4 h-4 mt-0.5 shrink-0"
                    style={{ color: "var(--brand-verde)" }}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-sans text-foreground font-medium">
                    {p}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Image */}
          <div className="relative">
            {/* Accent border */}
            <div
              className="absolute -top-4 -left-4 w-full h-full rounded border-2"
              style={{ borderColor: "var(--brand-terracota)" }}
            />
            <div className="relative rounded overflow-hidden shadow-xl aspect-[4/3]">
              <Image
                src="/images/team-meeting.jpg"
                alt="Equipo de ingenieros de C&R Isaza revisando planos de obra"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating badge */}
            <div
              className="absolute -bottom-5 -right-5 w-32 h-32 rounded flex flex-col items-center justify-center text-white shadow-xl"
              style={{ backgroundColor: "var(--brand-terracota)" }}
            >
              <span className="font-serif font-bold text-3xl leading-none">
                +20
              </span>
              <span className="text-xs text-center font-sans leading-tight mt-1 px-2 text-white/90">
                años de experiencia en la industria
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
