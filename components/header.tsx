"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Facebook, Instagram } from "lucide-react"
import Link from "next/link"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <span className="text-lg font-bold text-primary-foreground">ABID</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-foreground">Associação Beneficente</p>
              <p className="text-xs text-muted-foreground">Irmãs Dorcas</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="#sobre" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Sobre
            </Link>
            <Link href="#projetos" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Projetos
            </Link>
            <Link href="#galeria" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Galeria
            </Link>
            <Link href="#cursos" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Cursos
            </Link>
            <Link href="#contato" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Contato
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <Button variant="ghost" size="icon" asChild>
                <a
                  href="https://www.facebook.com/profile.php?id=61551782171500"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook className="h-4 w-4" />
                  <span className="sr-only">Facebook</span>
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://www.instagram.com/abid_anapolis/" target="_blank" rel="noopener noreferrer">
                  <Instagram className="h-4 w-4" />
                  <span className="sr-only">Instagram</span>
                </a>
              </Button>
            </div>
            <Button className="hidden md:inline-flex" asChild>
              <Link href="#inscricao">Inscreva-se</Link>
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">Menu</span>
            </Button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link
              href="#sobre"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Sobre
            </Link>
            <Link
              href="#projetos"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Projetos
            </Link>
            <Link
              href="#galeria"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Galeria
            </Link>
            <Link
              href="#cursos"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Cursos
            </Link>
            <Link
              href="#contato"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Contato
            </Link>
            <Button className="w-full" asChild>
              <Link href="#inscricao" onClick={() => setIsMenuOpen(false)}>
                Inscreva-se
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
