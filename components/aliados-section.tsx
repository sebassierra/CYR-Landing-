"use client"

import Image from "next/image"

const WA_LINK =
  "https://wa.me/573108986466?text=Hola,%20estoy%20buscando%20una%20asesor%C3%ADa.%20Mi%20nombre%20es%20X%20y%20soy%20administrador%20en%20la%20unidad%20Y"

const partners = [
  {
    name: "Pintuco",
    role: "Aliado Oficial de Pintura",
    description: "Aplicadores certificados del sistema Pintuco para fachadas e impermeabilización.",
    logo: "https://isazareformas.com/images/logo-pintuco.png",
  },
  {
    name: "Fiberglass Colombia",
    role: "Aliado en Impermeabilización",
    description: "Instaladores autorizados de sistemas de impermeabilización Fiberglass Colombia.",
    logo: "https://isazareformas.com/images/logo-fiberglass.png",
  },
  {
    name: "Danosa",
    role: "Aliado en Impermeabilización",
    description: "Soluciones impermeabilizantes de alto rendimiento para cubiertas y terrazas.",
    logo: "https://isazareformas.com/images/logo-danosa.png",
  },
  {
    name: "Staff House",
    role: "Aliado de Servicios",
    description: "Apoyo logístico y de personal especializado para proyectos de gran escala.",
    logo: "https://isazareformas.com/images/logo-staffhouse.png",
  },
]

const clients = [
  { name: "Gerencia de la Propiedad Horizontal SAS", years: "+15 años de confianza" },
  { name: "Mall San Lucas Plaza",                    years: "+10 años" },
  { name: "Abelardo Yepes SAS",                      years: "+10 años" },
  { name: "Mineros SA",                              years: "+10 años" },
  { name: "A la Medida PH",                         years: "+6 años" },
]

export function AliadosSection() {
  return (
    <section
      id="aliados"
      className="py-20 lg:py-24"
      style={{ backgroundColor: "var(--surface-muted)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Partners */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div
                className="w-10 h-0.5"
                style={{ backgroundColor: "var(--brand-terracota)" }}
              />
              <span
                className="text-sm font-sans font-semibold tracking-widest uppercase"
                style={{ color: "var(--brand-terracota)" }}
              >
                Aliados Estratégicos
              </span>
            </div>
            <h2 className="font-serif text-3xl font-bold text-foreground text-balance mb-8">
              Respaldados por las mejores marcas del sector
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {partners.map((p) => (
                <div
                  key={p.name}
                  className="flex items-start gap-4 bg-white rounded p-4 border border-border shadow-sm"
                >
                  <div className="w-14 h-14 rounded bg-white border border-border flex items-center justify-center shrink-0 overflow-hidden p-1.5">
                    <Image
                      src={p.logo}
                      alt={`Logo ${p.name}`}
                      width={48}
                      height={48}
                      className="object-contain w-full h-full"
                    />
                  </div>
                  <div>
                    <div className="font-serif font-bold text-sm text-foreground">{p.name}</div>
                    <div
                      className="text-xs font-sans font-semibold mb-1"
                      style={{ color: "var(--brand-verde)" }}
                    >
                      {p.role}
                    </div>
                    <p className="text-xs font-sans text-muted-foreground leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Clients */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div
                className="w-10 h-0.5"
                style={{ backgroundColor: "var(--brand-verde)" }}
              />
              <span
                className="text-sm font-sans font-semibold tracking-widest uppercase"
                style={{ color: "var(--brand-verde)" }}
              >
                Clientes de Confianza
              </span>
            </div>
            <h2 className="font-serif text-3xl font-bold text-foreground text-balance mb-8">
              Administraciones que confían en nosotros año tras año
            </h2>
            <div className="flex flex-col gap-3 mb-8">
              {clients.map((c, idx) => (
                <div
                  key={c.name}
                  className="flex items-center justify-between bg-white rounded p-4 border border-border shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                      style={{ backgroundColor: "var(--brand-terracota)" }}
                    >
                      {idx + 1}
                    </span>
                    <span className="font-sans font-semibold text-sm text-foreground">
                      {c.name}
                    </span>
                  </div>
                  {c.years && (
                    <span
                      className="text-xs font-sans font-bold shrink-0 ml-3"
                      style={{ color: "var(--brand-verde)" }}
                    >
                      {c.years}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Sello de garantía – solo logo, sin botón */}
            <div
              className="rounded-lg p-6 flex flex-col items-center"
              style={{ backgroundColor: "var(--brand-terracota)" }}
            >
              <div className="bg-white/95 rounded-lg px-5 py-3 shadow-sm">
                <Image
                  src="https://isazareformas.com/images/Logo-Isaza.png"
                  alt="CYR Isaza Reformas – Ingeniería Civil"
                  width={160}
                  height={80}
                  className="object-contain h-16 w-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
