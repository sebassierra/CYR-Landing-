"use client"

import { useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"

interface Project {
  id: number
  name: string
  category: "fachadas" | "impermeabilizacion" | "civil"
  location: string
  year: string
  image: string
  gallery: { src: string; alt: string }[]
}

const projects: Project[] = [
  {
    id: 1,
    name: "Edificio Swiss Living Suites",
    category: "fachadas",
    location: "Medellín, Antioquia",
    year: "2023",
    image: "/images/proyecto-fachada-1.jpg",
    gallery: [
      { src: "/images/proyecto-fachada-1.jpg", alt: "Fachada – imagen 1" },
      { src: "/images/proyecto-fachada-1.jpg", alt: "Fachada – imagen 2" },
      { src: "/images/proyecto-fachada-1.jpg", alt: "Fachada – imagen 3" },
    ],
  },
  {
    id: 2,
    name: "Conjunto Residencial El Nogal",
    category: "fachadas",
    location: "Envigado, Antioquia",
    year: "2022",
    image: "/images/proyecto-fachada-1.jpg",
    gallery: [
      { src: "/images/proyecto-fachada-1.jpg", alt: "El Nogal – imagen 1" },
      { src: "/images/proyecto-fachada-1.jpg", alt: "El Nogal – imagen 2" },
      { src: "/images/proyecto-fachada-1.jpg", alt: "El Nogal – imagen 3" },
    ],
  },
  {
    id: 3,
    name: "Parque Residencial Las Flores",
    category: "fachadas",
    location: "Sabaneta, Antioquia",
    year: "2021",
    image: "/images/proyecto-fachada-1.jpg",
    gallery: [
      { src: "/images/proyecto-fachada-1.jpg", alt: "Las Flores – imagen 1" },
      { src: "/images/proyecto-fachada-1.jpg", alt: "Las Flores – imagen 2" },
    ],
  },
  {
    id: 4,
    name: "Torres del Parque Residencial",
    category: "impermeabilizacion",
    location: "Medellín, Antioquia",
    year: "2023",
    image: "/images/proyecto-impermeabilizacion-1.jpg",
    gallery: [
      { src: "/images/proyecto-impermeabilizacion-1.jpg", alt: "Torres del Parque – imagen 1" },
      { src: "/images/proyecto-impermeabilizacion-1.jpg", alt: "Torres del Parque – imagen 2" },
      { src: "/images/proyecto-impermeabilizacion-1.jpg", alt: "Torres del Parque – imagen 3" },
    ],
  },
  {
    id: 5,
    name: "Edificio Alameda Business Center",
    category: "impermeabilizacion",
    location: "Itagüí, Antioquia",
    year: "2022",
    image: "/images/proyecto-impermeabilizacion-1.jpg",
    gallery: [
      { src: "/images/proyecto-impermeabilizacion-1.jpg", alt: "Alameda – imagen 1" },
      { src: "/images/proyecto-impermeabilizacion-1.jpg", alt: "Alameda – imagen 2" },
    ],
  },
  {
    id: 6,
    name: "Conjunto Bello Horizonte",
    category: "impermeabilizacion",
    location: "Bello, Antioquia",
    year: "2021",
    image: "/images/proyecto-impermeabilizacion-1.jpg",
    gallery: [
      { src: "/images/proyecto-impermeabilizacion-1.jpg", alt: "Bello Horizonte – imagen 1" },
      { src: "/images/proyecto-impermeabilizacion-1.jpg", alt: "Bello Horizonte – imagen 2" },
    ],
  },
  {
    id: 7,
    name: "Urbanización Villa del Río",
    category: "civil",
    location: "Sabaneta, Antioquia",
    year: "2023",
    image: "/images/proyecto-civil-1.jpg",
    gallery: [
      { src: "/images/proyecto-civil-1.jpg", alt: "Villa del Río – imagen 1" },
      { src: "/images/proyecto-civil-1.jpg", alt: "Villa del Río – imagen 2" },
      { src: "/images/proyecto-civil-1.jpg", alt: "Villa del Río – imagen 3" },
    ],
  },
  {
    id: 8,
    name: "Edificio Punta Cana Reservado",
    category: "civil",
    location: "Bello, Antioquia",
    year: "2021",
    image: "/images/proyecto-civil-1.jpg",
    gallery: [
      { src: "/images/proyecto-civil-1.jpg", alt: "Punta Cana – imagen 1" },
      { src: "/images/proyecto-civil-1.jpg", alt: "Punta Cana – imagen 2" },
    ],
  },
  {
    id: 9,
    name: "Residencias El Campestre",
    category: "civil",
    location: "Envigado, Antioquia",
    year: "2020",
    image: "/images/proyecto-civil-1.jpg",
    gallery: [
      { src: "/images/proyecto-civil-1.jpg", alt: "El Campestre – imagen 1" },
      { src: "/images/proyecto-civil-1.jpg", alt: "El Campestre – imagen 2" },
    ],
  },
]

const tabs = [
  { id: "fachadas", label: "Fachadas" },
  { id: "impermeabilizacion", label: "Impermeabilización" },
  { id: "civil", label: "Obra Civil" },
] as const

type TabId = typeof tabs[number]["id"]

interface ModalProps {
  project: Project
  onClose: () => void
}

function ProjectModal({ project, onClose }: ModalProps) {
  const [currentIdx, setCurrentIdx] = useState(0)
  const total = project.gallery.length
  const current = project.gallery[currentIdx]

  const prev = () => setCurrentIdx((i) => (i === 0 ? total - 1 : i - 1))
  const next = () => setCurrentIdx((i) => (i === total - 1 ? 0 : i + 1))

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Galería: ${project.name}`}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-start justify-between px-6 py-4"
          style={{ backgroundColor: "var(--brand-terracota)" }}
        >
          <div>
            <h3 className="font-serif font-bold text-xl text-white leading-tight">
              {project.name}
            </h3>
            <div className="flex items-center gap-3 mt-1">
              <span className="flex items-center gap-1 text-white/75 text-xs font-sans">
                <MapPin className="w-3 h-3" />
                {project.location}
              </span>
              <span className="text-white/75 text-xs font-sans">· {project.year}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors p-1 ml-4 shrink-0"
            aria-label="Cerrar galería"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Carousel */}
        <div className="relative bg-black select-none">
          <div className="relative aspect-video overflow-hidden">
            <Image
              src={current.src}
              alt={current.alt}
              fill
              className="object-cover transition-opacity duration-300"
            />
            {/* Gradient sides for depth */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 pointer-events-none" />

            {/* Prev arrow */}
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition-all"
              aria-label="Imagen anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Next arrow */}
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition-all"
              aria-label="Imagen siguiente"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Counter badge */}
            <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs font-sans font-semibold px-2.5 py-1 rounded-full">
              {currentIdx + 1} / {total}
            </div>
          </div>

          {/* Dot / bar indicators — collapses to a scrollable row for large galleries */}
          <div className="flex items-center justify-center gap-1.5 py-3 bg-black/80 overflow-x-auto px-4 scrollbar-none">
            {project.gallery.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIdx(i)}
                className={cn(
                  "rounded-full shrink-0 transition-all duration-200",
                  i === currentIdx
                    ? "w-5 h-2"
                    : "w-2 h-2 bg-white/40 hover:bg-white/70"
                )}
                style={i === currentIdx ? { backgroundColor: "var(--brand-terracota)", height: "8px" } : {}}
                aria-label={`Ir a imagen ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Swipe hint */}
        <div className="px-6 py-3 flex items-center justify-center gap-2 border-t border-border">
          <ChevronLeft className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs font-sans text-muted-foreground">
            Usa las flechas para navegar por la galería del proyecto
          </span>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </div>
      </div>
    </div>
  )
}

export function PortafolioSection() {
  const [activeTab, setActiveTab] = useState<TabId>("fachadas")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filtered = projects.filter((p) => p.category === activeTab)

  return (
    <section id="portafolio" className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-10">
          <div className="flex items-center gap-4 mb-4">
            <div
              className="w-10 h-0.5"
              style={{ backgroundColor: "var(--brand-terracota)" }}
            />
            <span
              className="text-sm font-sans font-semibold tracking-widest uppercase"
              style={{ color: "var(--brand-terracota)" }}
            >
              Portafolio
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground leading-tight text-balance mb-3">
            Proyectos que hablan por nosotros
          </h2>
          <p className="font-sans text-muted-foreground leading-relaxed">
            Cada proyecto es un testimonio de nuestro compromiso con la excelencia técnica.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-5 py-2.5 rounded text-sm font-semibold font-sans transition-all",
                activeTab === tab.id
                  ? "text-white shadow-sm"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              )}
              style={
                activeTab === tab.id
                  ? { backgroundColor: "var(--brand-terracota)" }
                  : {}
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Project Grid – 3 columns */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group cursor-pointer rounded overflow-hidden shadow-sm border border-border hover:shadow-md transition-all"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-colors" />
                {/* Hover CTA */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span
                    className="px-4 py-2 rounded text-xs font-bold text-white tracking-wide uppercase"
                    style={{ backgroundColor: "var(--brand-terracota)" }}
                  >
                    Ver Galería de Fotos
                  </span>
                  <div className="flex gap-1">
                    {project.gallery.map((_, i) => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/70" />
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-4 bg-white">
                <div className="flex items-center justify-between mb-1">
                  <span
                    className="text-xs font-sans font-semibold uppercase tracking-wider"
                    style={{ color: "var(--brand-verde)" }}
                  >
                    {project.year}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground font-sans">
                    <MapPin className="w-3 h-3" />
                    {project.location.split(",")[0]}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-base text-foreground leading-snug">
                  {project.name}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}
