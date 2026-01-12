import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { EventCountdown } from "@/components/event-countdown"
import { About } from "@/components/about"
import { Projects } from "@/components/projects"
import { Gallery } from "@/components/gallery"
import { Courses } from "@/components/courses"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <EventCountdown />
        <About />
        <Projects />
        <Gallery />
        <Courses />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
