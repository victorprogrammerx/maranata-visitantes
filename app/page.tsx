import Link from "next/link"
import Image from "next/image"
import { getAllPolos } from "@/lib/polos-igrejas"

export default function Home() {
  const polos = getAllPolos()

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header com banner do evento */}
        <div className="mb-8 rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="/images/convite-evento.jpeg"
            alt="Trombetas e Festas 2025"
            width={800}
            height={1200}
            className="w-full h-auto"
            priority
          />
        </div>

        {/* Título e descrição */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-white mb-3 text-balance">Cadastro de Visitantes</h1>
          <p className="text-blue-200 text-lg text-pretty">Selecione seu polo e igreja para se cadastrar</p>
        </div>

        {/* Lista de Polos */}
        <div className="space-y-6">
          {polos.map((polo) => (
            <div key={polo.id} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-xl">
              <h2 className="text-xl font-semibold text-amber-300 mb-4 flex items-center gap-2">
                <span className="text-2xl">🏛️</span>
                {polo.nome}
              </h2>
              <div className="space-y-3">
                {polo.igrejas.map((igreja) => (
                  <Link
                    key={igreja.id}
                    href={`/visitantes/${polo.id}/${igreja.id}`}
                    className="block bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-6 py-4 rounded-lg font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
                  >
                    <span className="flex items-center justify-between">
                      <span>{igreja.nome}</span>
                      <span>→</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Link Admin */}
        <div className="mt-12 text-center">
          <Link href="/admin" className="inline-block text-blue-300 hover:text-amber-300 transition-colors underline">
            Acesso Administrativo
          </Link>
        </div>
      </div>
    </main>
  )
}
