"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Camera } from "lucide-react"

export function Gallery() {
  const [activeTab, setActiveTab] = useState("todos")

  const tabs = [
    { id: "todos", label: "Todos" },
    { id: "musica", label: "Música" },
    { id: "costura", label: "Costura" },
    { id: "eventos", label: "Eventos" },
  ]

  const images = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    category: ["musica", "costura", "eventos"][i % 3],
    query: ["children+music+class", "sewing+class+community", "community+event+gathering"][i % 3],
  }))

  const filteredImages = activeTab === "todos" ? images : images.filter((img) => img.category === activeTab)

  return (
    <section id="galeria" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 mb-4">
            <Camera className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Galeria</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Momentos que marcam nossa história</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            Veja os momentos especiais dos nossos projetos e eventos que transformam vidas.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "default" : "outline"}
              onClick={() => setActiveTab(tab.id)}
              className="rounded-full"
            >
              {tab.label}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredImages.map((image) => (
            <Card key={image.id} className="overflow-hidden group cursor-pointer">
              <div className="aspect-square relative">
                <img
                  src={`/.jpg?height=300&width=300&query=${image.query}`}
                  alt={`Galeria ${image.id}`}
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
