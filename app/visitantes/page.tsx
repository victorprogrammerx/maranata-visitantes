import { getAllPolos } from "@/lib/polos-igrejas"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import Image from "next/image"

export default function VisitantesPage() {
  const polos = getAllPolos()

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a2332] via-[#2a3f5f] to-[#1a2332]">
      {/* Header com imagem do evento */}
      <div className="relative w-full h-64 overflow-hidden">
        <Image src="/images/image.png" alt="Trombetas e Festas 2025" fill className="object-cover" priority />
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-center text-white mb-2">Bem-vindo ao Evento</h1>
          <p className="text-center text-[#d4af37] mb-8 text-lg">Selecione seu Polo e Igreja</p>

          <div className="space-y-6">
            {polos.map((polo) => (
              <Card key={polo.id} className="bg-white/10 backdrop-blur-sm border-[#d4af37]/30 p-6">
                <h2 className="text-2xl font-bold text-[#d4af37] mb-4">{polo.nome}</h2>
                <div className="grid gap-3">
                  {polo.igrejas.map((igreja) => (
                    <Link
                      key={igreja.id}
                      href={`/visitantes/${polo.id}/${igreja.id}`}
                      className="block p-4 rounded-lg bg-gradient-to-r from-[#d4af37]/20 to-[#d4af37]/10 border border-[#d4af37]/30 hover:border-[#d4af37] hover:bg-[#d4af37]/30 transition-all duration-300"
                    >
                      <span className="text-white font-medium">{igreja.nome}</span>
                    </Link>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
