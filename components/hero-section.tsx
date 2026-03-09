"use client"

import Image from "next/image"
import { ArrowRight } from "lucide-react"

const WA_LINK =
  "https://wa.me/573108986466?text=Hola,%20estoy%20buscando%20una%20asesor%C3%ADa.%20Mi%20nombre%20es%20X%20y%20soy%20administrador%20en%20la%20unidad%20Y"

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <Image
        src="/images/hero-bg.jpg"
        alt="Obra de ingeniería civil CYR Isaza"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(139,58,58,0.38) 0%, rgba(20,20,20,0.45) 60%, rgba(20,20,20,0.35) 100%)",
        }}
      />

      {/* Vertical accent line */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1"
        style={{ backgroundColor: "var(--brand-terracota)" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 w-full">
        <div className="max-w-3xl">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 mb-6">
            <div
              className="w-8 h-0.5"
              style={{ backgroundColor: "var(--brand-terracota)" }}
            />
            <span className="text-white/80 text-sm font-sans font-medium tracking-widest uppercase">
              Ingeniería Civil · Colombia
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight text-balance mb-6">
            +20 Años Construyendo{" "}
            <span style={{ color: "#e8a0a0" }}>Confianza</span> y Calidad en
            Ingeniería Civil
          </h1>

          {/* Subtitle */}
          <p className="font-sans text-lg text-white/80 leading-relaxed mb-10 max-w-2xl">
            Especialistas en Mantenimiento de Fachadas, Impermeabilización y
            Obras Civiles Complejas. Su inmueble, protegido por el equipo más
            comprometido de Colombia.
          </p>

          {/* Single button */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#portafolio"
              onClick={(e) => {
                e.preventDefault()
                document
                  .querySelector("#portafolio")
                  ?.scrollIntoView({ behavior: "smooth" })
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded font-semibold text-sm border-2 text-white transition-all hover:bg-white hover:text-foreground"
              style={{ borderColor: "var(--brand-terracota)" }}
            >
              Ver Proyectos
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 animate-bounce">
        <div className="w-0.5 h-8 bg-white/40 rounded-full" />
      </div>
    </section>
  )
}
