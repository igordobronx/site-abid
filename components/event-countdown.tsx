"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Calendar, CreditCard } from "lucide-react"

export function EventCountdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const targetDate = new Date("2025-06-15T00:00:00").getTime()

    const updateCountdown = () => {
      const now = new Date().getTime()
      const distance = targetDate - now

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      })
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section id="inscricao" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="overflow-hidden border-2 border-primary/20">
          <div className="bg-gradient-to-r from-primary to-accent p-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 mb-4">
              <Calendar className="h-4 w-4 text-white" />
              <span className="text-sm font-medium text-white">Evento Especial</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2 text-balance">Faltam para o CIBEA 2025</h2>
          </div>

          <div className="p-8 sm:p-12 bg-card">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Dias", value: timeLeft.days },
                { label: "Horas", value: timeLeft.hours },
                { label: "Minutos", value: timeLeft.minutes },
                { label: "Segundos", value: timeLeft.seconds },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="rounded-lg bg-muted p-4 mb-2">
                    <p className="text-4xl sm:text-5xl font-bold text-primary tabular-nums">
                      {item.value.toString().padStart(2, "0")}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="text-center space-y-6">
              <div className="inline-flex items-center justify-center rounded-xl bg-accent/10 px-6 py-3">
                <p className="text-2xl sm:text-3xl font-bold text-accent">R$ 150,00</p>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <CreditCard className="h-4 w-4" />
                <span>Parcele em até 4x no cartão</span>
              </div>
              <Button size="lg" className="w-full sm:w-auto min-w-64">
                Fazer Inscrição Agora
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
