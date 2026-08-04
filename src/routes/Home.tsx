import { Nav } from '@/sections/Nav'
import { Hero } from '@/sections/Hero'
import { Stats } from '@/sections/Stats'
import { Tools } from '@/sections/Tools'
import { Services } from '@/sections/Services'
import { Process } from '@/sections/Process'
import { Projects } from '@/sections/Projects'
import { Education, Experience } from '@/sections/Timeline'
import { Testimonials } from '@/sections/Testimonials'
import { Contact, Footer } from '@/sections/Contact'
import { useReveal } from '@/hooks/useReveal'
import { useLang } from '@/i18n/lang'

export default function Home() {
  const { lang } = useLang()
  // Pindai ulang saat bahasa berganti — teks berubah panjang, tinggi elemen ikut.
  useReveal([lang])

  return (
    <div className="relative w-full overflow-hidden">
      <div className="pointer-events-none fixed inset-0 z-0 [background:radial-gradient(1100px_600px_at_82%_-8%,rgba(138,90,46,.08),transparent_60%),radial-gradient(900px_600px_at_2%_12%,rgba(205,155,99,.06),transparent_55%)]" />

      <div className="relative z-1">
        <Nav />
        <main>
          <Hero />
          <Stats />
          <Tools />
          <Services />
          <Process />
          <Projects />
          <Experience />
          <Education />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
