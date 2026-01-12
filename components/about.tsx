import { Card } from "@/components/ui/card"
import { Users, Target, Heart } from "lucide-react"

export function About() {
  return (
    <section id="sobre" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 mb-6">
              <Heart className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Sobre nós</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">
              Transformando vidas através da solidariedade
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                A <strong className="text-foreground">Associação Beneficente Irmãs Dorcas</strong> é uma organização sem
                fins lucrativos que tem como missão promover a assistência social, educacional e cultural às comunidades
                carentes.
              </p>
              <p>
                Nossa associação tem trabalhado incansavelmente para transformar vidas e criar um futuro melhor para
                todos através de projetos educacionais, culturais e de capacitação profissional.
              </p>
            </div>
            <div className="mt-8 rounded-lg bg-muted p-6">
              <p className="text-sm font-medium text-muted-foreground mb-2">Presidente</p>
              <p className="text-lg font-semibold text-foreground">Pra. Eliud Magalhães</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                icon: Users,
                title: "Comunidade",
                description: "Atendemos famílias carentes em Anápolis e região",
              },
              {
                icon: Target,
                title: "Missão",
                description: "Promover assistência social, educacional e cultural",
              },
              {
                icon: Heart,
                title: "Impacto",
                description: "Mais de 500 vidas transformadas desde 2023",
              },
              {
                icon: Heart,
                title: "Valores",
                description: "Solidariedade, respeito e transformação social",
              },
            ].map((item, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2 text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
