import { Facebook, Instagram, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-primary-foreground">ABID</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Associação Beneficente</p>
                <p className="text-xs text-muted-foreground">Irmãs Dorcas</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Transformando vidas através da solidariedade e do amor ao próximo.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Navegação</h3>
            <ul className="space-y-2">
              {["Sobre", "Projetos", "Galeria", "Cursos", "Contato"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Contato</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>(62) 99849-4668</li>
              <li>adibsolidario@gmail.com</li>
              <li className="leading-relaxed">
                Av. Tiradentes, 1402
                <br />
                Maracanã - Anápolis, GO
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Redes Sociais</h3>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" asChild>
                <a
                  href="https://www.facebook.com/profile.php?id=61551782171500"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook className="h-4 w-4" />
                  <span className="sr-only">Facebook</span>
                </a>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <a href="https://www.instagram.com/abid_anapolis/" target="_blank" rel="noopener noreferrer">
                  <Instagram className="h-4 w-4" />
                  <span className="sr-only">Instagram</span>
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center sm:text-left">
            © 2025 ABID - Associação Beneficente Irmãs Dorcas. Todos os direitos reservados.
          </p>
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            Feito com <Heart className="h-4 w-4 text-primary fill-primary" /> para a comunidade
          </p>
        </div>
      </div>
    </footer>
  )
}
