"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const WA_LINK =
  "https://wa.me/573108986466?text=Hola,%20estoy%20buscando%20una%20asesor%C3%ADa.%20Mi%20nombre%20es%20X%20y%20soy%20administrador%20en%20la%20unidad%20Y"

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  {
    label: "Portafolio",
    href: "#portafolio",
    dropdown: [
      { label: "Fachadas", href: "#portafolio" },
      { label: "Impermeabilización", href: "#portafolio" },
      { label: "Obra Civil", href: "#portafolio" },
    ],
  },
  { label: "Contacto", href: "#contacto" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleLinkClick = (href: string) => {
    setMobileOpen(false)
    setDropdownOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-sm shadow-md border-b border-border"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20 lg:h-24">
        {/* Logo */}
        <Link
          href="#inicio"
          onClick={() => handleLinkClick("#inicio")}
          className="flex items-center gap-4 group"
          aria-label="CYR Isaza Ingeniería Civil – Inicio"
        >
          {/* Logo image */}
          <div
            className={cn(
              "relative flex-shrink-0 transition-all duration-300",
              isScrolled ? "h-14" : "h-16"
            )}
          >
            <Image
              src="https://isazareformas.com/images/Logo-Isaza.png"
              alt="Logo CYR Isaza"
              width={64}
              height={64}
              priority
              className={cn(
                "object-contain h-full w-auto transition-all duration-300",
                !isScrolled && "drop-shadow-[0_1px_4px_rgba(0,0,0,0.55)]"
              )}
            />
          </div>
          {/* Brand text */}
          <div className="hidden sm:flex flex-col leading-tight">
            <span
              className={cn(
                "font-serif font-bold text-xl tracking-tight transition-colors duration-300",
                isScrolled ? "" : "text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]"
              )}
              style={isScrolled ? { color: "var(--brand-terracota)" } : undefined}
            >
              CYR ISAZA
            </span>
            <span
              className={cn(
                "font-sans text-xs font-semibold tracking-widest uppercase transition-colors duration-300",
                isScrolled ? "text-muted-foreground" : "text-white/75"
              )}
            >
              Ingeniería Civil
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) =>
            link.dropdown ? (
              <li key={link.label} className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className={cn(
                    "flex items-center gap-1 text-sm font-medium transition-colors",
                    isScrolled
                      ? "text-foreground hover:text-primary"
                      : "text-white/90 hover:text-white"
                  )}
                  aria-expanded={dropdownOpen}
                >
                  {link.label}
                  <ChevronDown
                    className={cn("w-4 h-4 transition-transform", dropdownOpen && "rotate-180")}
                  />
                </button>
                {dropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded shadow-lg border border-border overflow-hidden">
                    {link.dropdown.map((item) => (
                      <button
                        key={item.label}
                        onClick={() => handleLinkClick(item.href)}
                        className="w-full text-left px-4 py-3 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </li>
            ) : (
              <li key={link.label}>
                <button
                  onClick={() => handleLinkClick(link.href)}
                  className={cn(
                    "text-sm font-medium transition-colors",
                    isScrolled
                      ? "text-foreground hover:text-primary"
                      : "text-white/90 hover:text-white"
                  )}
                >
                  {link.label}
                </button>
              </li>
            )
          )}
        </ul>

        {/* CTA – WhatsApp */}
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex items-center px-5 py-2.5 rounded text-sm font-semibold text-white transition-all hover:opacity-90"
          style={{ backgroundColor: "var(--brand-verde)" }}
        >
          Asesoría
        </a>

        {/* Mobile Toggle */}
        <button
          className={cn(
            "lg:hidden p-2 rounded",
            isScrolled ? "text-foreground" : "text-white"
          )}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-border shadow-lg">
          <ul className="px-6 py-4 flex flex-col gap-1">
            {navLinks.map((link) =>
              link.dropdown ? (
                <li key={link.label}>
                  <div
                    className="py-3 text-sm font-semibold uppercase tracking-wider"
                    style={{ color: "var(--brand-terracota)" }}
                  >
                    {link.label}
                  </div>
                  {link.dropdown.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => handleLinkClick(item.href)}
                      className="w-full text-left pl-4 py-2.5 text-sm text-foreground hover:text-primary transition-colors"
                    >
                      — {item.label}
                    </button>
                  ))}
                </li>
              ) : (
                <li key={link.label}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="w-full text-left py-3 text-sm font-medium text-foreground hover:text-primary transition-colors border-b border-border last:border-0"
                  >
                    {link.label}
                  </button>
                </li>
              )
            )}
            <li className="pt-3">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-3 rounded text-sm font-semibold text-white transition-all hover:opacity-90"
                style={{ backgroundColor: "var(--brand-verde)" }}
              >
                Asesoría
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
