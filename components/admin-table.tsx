"use client"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

interface Visitante {
  id: number
  nome: string
  telefone: string
  endereco: string
  cep: string
  cidade: string
  estado: string
  polo: string
  igreja: string
  aceita_visita: number
  created_at: string
}

interface AdminTableProps {
  visitantes: any[]
}

export default function AdminTable({ visitantes }: AdminTableProps) {
  const [busca, setBusca] = useState("")
  const [filtroVisita, setFiltroVisita] = useState<"todos" | "aceita" | "nao_aceita">("todos")
  const [ordenacao, setOrdenacao] = useState<"recente" | "antigo" | "nome">("recente")

  const visitantesFiltrados = useMemo(() => {
    let resultado = [...visitantes]

    // Filtrar por busca
    if (busca) {
      resultado = resultado.filter(
        (v) =>
          v.nome.toLowerCase().includes(busca.toLowerCase()) ||
          v.telefone.includes(busca) ||
          v.polo.toLowerCase().includes(busca.toLowerCase()) ||
          v.igreja.toLowerCase().includes(busca.toLowerCase()),
      )
    }

    // Filtrar por aceita visita
    if (filtroVisita === "aceita") {
      resultado = resultado.filter((v) => v.aceita_visita === 1)
    } else if (filtroVisita === "nao_aceita") {
      resultado = resultado.filter((v) => v.aceita_visita === 0)
    }

    // Ordenar
    if (ordenacao === "recente") {
      resultado.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    } else if (ordenacao === "antigo") {
      resultado.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
    } else if (ordenacao === "nome") {
      resultado.sort((a, b) => a.nome.localeCompare(b.nome))
    }

    return resultado
  }, [visitantes, busca, filtroVisita, ordenacao])

  return (
    <div className="space-y-4">
      {/* Controles */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
          <Input
            type="text"
            placeholder="Buscar por nome, telefone, polo ou igreja..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-white/50"
          />
        </div>

        <div className="flex gap-2">
          <select
            value={filtroVisita}
            onChange={(e) => setFiltroVisita(e.target.value as any)}
            className="px-4 py-2 bg-white/20 border border-white/30 text-white rounded-md"
          >
            <option value="todos">Todos</option>
            <option value="aceita">Aceita Visita</option>
            <option value="nao_aceita">Não Aceita</option>
          </select>

          <select
            value={ordenacao}
            onChange={(e) => setOrdenacao(e.target.value as any)}
            className="px-4 py-2 bg-white/20 border border-white/30 text-white rounded-md"
          >
            <option value="recente">Mais Recente</option>
            <option value="antigo">Mais Antigo</option>
            <option value="nome">Nome A-Z</option>
          </select>
        </div>
      </div>

      {/* Resultados */}
      <p className="text-white/70 text-sm">
        Mostrando {visitantesFiltrados.length} de {visitantes.length} visitantes
      </p>

      {/* Tabela - Desktop */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/20">
              <th className="text-left text-white/80 font-medium p-3">Nome</th>
              <th className="text-left text-white/80 font-medium p-3">Telefone</th>
              <th className="text-left text-white/80 font-medium p-3">Endereço</th>
              <th className="text-left text-white/80 font-medium p-3">Polo</th>
              <th className="text-left text-white/80 font-medium p-3">Igreja</th>
              <th className="text-center text-white/80 font-medium p-3">Aceita Visita</th>
              <th className="text-left text-white/80 font-medium p-3">Data</th>
            </tr>
          </thead>
          <tbody>
            {visitantesFiltrados.map((visitante) => (
              <tr key={visitante.id} className="border-b border-white/10 hover:bg-white/5">
                <td className="text-white p-3">{visitante.nome}</td>
                <td className="text-white/80 p-3">{visitante.telefone}</td>
                <td className="text-white/80 p-3 text-sm">
                  {visitante.endereco}
                  {visitante.cidade && `, ${visitante.cidade}`}
                  {visitante.estado && `-${visitante.estado}`}
                </td>
                <td className="text-white/80 p-3">{visitante.polo}</td>
                <td className="text-white/80 p-3">{visitante.igreja}</td>
                <td className="text-center p-3">
                  {visitante.aceita_visita === 1 ? (
                    <span className="inline-block px-2 py-1 bg-green-500/20 text-green-500 rounded text-xs">Sim</span>
                  ) : (
                    <span className="inline-block px-2 py-1 bg-red-500/20 text-red-500 rounded text-xs">Não</span>
                  )}
                </td>
                <td className="text-white/80 p-3 text-sm">
                  {new Date(visitante.created_at).toLocaleDateString("pt-BR")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cards - Mobile */}
      <div className="lg:hidden space-y-3">
        {visitantesFiltrados.map((visitante) => (
          <div key={visitante.id} className="bg-white/5 border border-white/20 rounded-lg p-4 space-y-2">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-white font-medium">{visitante.nome}</h3>
                <p className="text-white/60 text-sm">{visitante.telefone}</p>
              </div>
              {visitante.aceita_visita === 1 ? (
                <span className="inline-block px-2 py-1 bg-green-500/20 text-green-500 rounded text-xs">
                  Aceita Visita
                </span>
              ) : (
                <span className="inline-block px-2 py-1 bg-red-500/20 text-red-500 rounded text-xs">Não Aceita</span>
              )}
            </div>
            <p className="text-white/70 text-sm">{visitante.endereco}</p>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-[#d4af37]">{visitante.polo}</span>
              <span className="text-white/50">•</span>
              <span className="text-white/70">{visitante.igreja}</span>
            </div>
            <p className="text-white/50 text-xs">{new Date(visitante.created_at).toLocaleDateString("pt-BR")}</p>
          </div>
        ))}
      </div>

      {visitantesFiltrados.length === 0 && (
        <div className="text-center py-12">
          <p className="text-white/70">Nenhum visitante encontrado</p>
        </div>
      )}
    </div>
  )
}
