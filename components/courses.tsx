import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Clock, Calendar } from "lucide-react"

export function Courses() {
  return (
    <section id="cursos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 mb-4">
            <Calendar className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Cursos</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Cursos Abertos!</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            Inscrições abertas para nossos cursos de capacitação profissional.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="overflow-hidden hover:shadow-xl transition-shadow">
            <div className="aspect-video relative overflow-hidden">
              <img src="/sewing-machine-course-learning.jpg" alt="Curso de Costura" className="h-full w-full object-cover" />
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground">
                  <Clock className="h-3 w-3" />
                  Inscrições Abertas
                </span>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <h3 className="text-2xl font-bold text-foreground">Curso de Corte, Costura e Modelagem</h3>
              <p className="text-muted-foreground leading-relaxed">
                Aprenda técnicas profissionais de costura, corte e modelagem. Desenvolva habilidades para confeccionar
                suas próprias peças e iniciar uma carreira na área.
              </p>
              <ul className="space-y-2">
                {[
                  "Técnicas de corte profissional",
                  "Costura à máquina",
                  "Modelagem básica e avançada",
                  "Certificado ao final do curso",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full" size="lg">
                Fazer Inscrição
              </Button>
            </div>
          </Card>

          <Card className="overflow-hidden hover:shadow-xl transition-shadow">
            <div className="aspect-video relative overflow-hidden">
              <img src="/computer-class-learning-technology.jpg" alt="Curso de Informática" className="h-full w-full object-cover" />
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground">
                  <Clock className="h-3 w-3" />
                  Inscrições Abertas
                </span>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <h3 className="text-2xl font-bold text-foreground">Curso de Informática Básica</h3>
              <p className="text-muted-foreground leading-relaxed">
                Aprenda os fundamentos da informática e navegação na internet. Ideal para quem está começando ou quer
                aprimorar suas habilidades digitais.
              </p>
              <ul className="space-y-2">
                {[
                  "Sistema Windows e navegação",
                  "Internet e e-mail",
                  "Pacote Office (Word, Excel)",
                  "Certificado ao final do curso",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full" size="lg">
                Fazer Inscrição
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
