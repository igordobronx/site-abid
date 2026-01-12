import { Card } from "@/components/ui/card"
import { Music, Users, Scissors, Monitor, GraduationCap, Heart } from "lucide-react"

export function Projects() {
  const projects = [
    {
      icon: Music,
      title: "Musicalização Infantil",
      description:
        "Aulas de música para crianças, proporcionando desenvolvimento artístico e cultural através da educação musical.",
    },
    {
      icon: Users,
      title: "Projeto +60",
      description: "Atividades e oficinas para a melhor idade, promovendo qualidade de vida e integração social.",
    },
    {
      icon: Scissors,
      title: "Corte e Costura",
      description: "Capacitação profissional em costura e modelagem, promovendo independência financeira.",
    },
    {
      icon: Monitor,
      title: "Informática",
      description: "Cursos de informática básica e avançada para inclusão digital da comunidade.",
    },
    {
      icon: GraduationCap,
      title: "Nossos Colégios",
      description: "Apoio educacional e parcerias com instituições de ensino da região.",
    },
  ]

  return (
    <section id="projetos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 mb-4">
            <Heart className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Nossos Projetos</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Projetos que transformam vidas</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            Na ABID, estamos comprometidos em transformar vidas e comunidades através de projetos educacionais e de
            capacitação profissional.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-all hover:-translate-y-1 group">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent mb-4 group-hover:scale-110 transition-transform">
                <project.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">{project.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{project.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
