import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { TrustBar } from "@/components/trust-bar"
import { QuienesSomosSection } from "@/components/quienes-somos-section"
import { ServiciosSection } from "@/components/servicios-section"
import { PortafolioSection } from "@/components/portafolio-section"
import { AliadosSection } from "@/components/aliados-section"
import { ContactoSection } from "@/components/contacto-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustBar />
        <QuienesSomosSection />
        <ServiciosSection />
        <PortafolioSection />
        <AliadosSection />
        <ContactoSection />
      </main>
      <Footer />
    </>
  )
}
