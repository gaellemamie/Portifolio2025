import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import Stats from "@/components/stats"
import Skills from "@/components/skills"
import Experience from "@/components/experience"
import Education from "@/components/education"
import Languages from "@/components/languages"
import Resume from "@/components/resume"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import "./bg-grid-pattern.css"

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>
      <Navbar />
      <div className="container mx-auto px-4 py-8 overflow-x-hidden">
        <Hero />
        <Stats />
        <Skills />
        <Experience />
        <Education />
        <Languages />
        <Resume />
        <Contact />
      </div>
      <Footer />
    </main>
  )
}
