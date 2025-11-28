import { initDatabase, getStats, getAllVisitantes } from "@/lib/db"
import { Card } from "@/components/ui/card"
import { Users, Eye, CheckCircle, XCircle, Church, MapPin } from "lucide-react"
import AdminTable from "@/components/admin-table"

export const dynamic = "force-dynamic"

export default function AdminPage() {
  initDatabase()
  const stats = getStats()
  const visitantes = getAllVisitantes()

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a2332] via-[#2a3f5f] to-[#1a2332]">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-[#d4af37] mb-2">Painel Administrativo</h1>
            <p className="text-white/80">Trombetas e Festas 2025 - Gestão de Visitantes</p>
          </div>

          {/* Cards de Estatísticas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="bg-white/10 backdrop-blur-sm border-[#d4af37]/30 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-sm mb-1">Total de Acessos</p>
                  <p className="text-3xl font-bold text-white">{stats.totalAcessos}</p>
                </div>
                <div className="bg-[#d4af37]/20 p-3 rounded-full">
                  <Eye className="w-6 h-6 text-[#d4af37]" />
                </div>
              </div>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-[#d4af37]/30 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-sm mb-1">Total de Cadastros</p>
                  <p className="text-3xl font-bold text-white">{stats.totalVisitantes}</p>
                </div>
                <div className="bg-[#d4af37]/20 p-3 rounded-full">
                  <Users className="w-6 h-6 text-[#d4af37]" />
                </div>
              </div>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-green-500/30 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-sm mb-1">Aceitam Visita</p>
                  <p className="text-3xl font-bold text-white">{stats.aceitamVisita}</p>
                </div>
                <div className="bg-green-500/20 p-3 rounded-full">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
              </div>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-red-500/30 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-sm mb-1">Não Aceitam Visita</p>
                  <p className="text-3xl font-bold text-white">{stats.naoAceitamVisita}</p>
                </div>
                <div className="bg-red-500/20 p-3 rounded-full">
                  <XCircle className="w-6 h-6 text-red-500" />
                </div>
              </div>
            </Card>
          </div>

          {/* Gráficos por Polo */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card className="bg-white/10 backdrop-blur-sm border-[#d4af37]/30 p-6">
              <h2 className="text-xl font-bold text-[#d4af37] mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Visitantes por Polo
              </h2>
              <div className="space-y-3">
                {stats.visitantesPorPolo.map((item: any) => (
                  <div key={item.polo} className="flex items-center justify-between">
                    <span className="text-white">{item.polo}</span>
                    <div className="flex items-center gap-3">
                      <div className="w-32 bg-white/10 rounded-full h-2">
                        <div
                          className="bg-[#d4af37] h-2 rounded-full"
                          style={{
                            width: `${(item.count / stats.totalVisitantes) * 100}%`,
                          }}
                        />
                      </div>
                      <span className="text-[#d4af37] font-bold w-8 text-right">{item.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-[#d4af37]/30 p-6">
              <h2 className="text-xl font-bold text-[#d4af37] mb-4 flex items-center gap-2">
                <Church className="w-5 h-5" />
                Visitantes por Igreja
              </h2>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {stats.visitantesPorIgreja.map((item: any, index: number) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex-1">
                      <span className="text-white text-sm block">{item.igreja}</span>
                      <span className="text-white/60 text-xs">{item.polo}</span>
                    </div>
                    <span className="text-[#d4af37] font-bold ml-3">{item.count}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Tabela de Visitantes */}
          <Card className="bg-white/10 backdrop-blur-sm border-[#d4af37]/30 p-6">
            <h2 className="text-xl font-bold text-[#d4af37] mb-4">Todos os Visitantes Cadastrados</h2>
            <AdminTable visitantes={visitantes} />
          </Card>
        </div>
      </div>
    </div>
  )
}
