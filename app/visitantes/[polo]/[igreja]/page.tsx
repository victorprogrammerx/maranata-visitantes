import { notFound } from "next/navigation"
import { POLOS_IGREJAS, getPoloNome, getIgrejaNome } from "@/lib/polos-igrejas"
import FormularioVisitante from "@/components/formulario-visitante"
import { initDatabase, createAcesso } from "@/lib/db"
import { headers } from "next/headers"

interface PageProps {
  params: Promise<{
    polo: string
    igreja: string
  }>
}

export default async function VisitantePage({ params }: PageProps) {
  const { polo, igreja } = await params

  // Verificar se polo e igreja existem
  const poloNome = getPoloNome(polo)
  const igrejaNome = getIgrejaNome(polo, igreja)

  if (!poloNome || !igrejaNome) {
    notFound()
  }

  // Inicializar banco e registrar acesso
  initDatabase()
  const headersList = await headers()
  const userAgent = headersList.get("user-agent") || ""
  const forwarded = headersList.get("x-forwarded-for")
  const ip = forwarded ? forwarded.split(",")[0] : "unknown"

  createAcesso({
    polo,
    igreja,
    user_agent: userAgent,
    ip_address: ip,
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a2332] via-[#2a3f5f] to-[#1a2332]">
      <FormularioVisitante polo={polo} igreja={igreja} poloNome={poloNome} igrejaNome={igrejaNome} />
    </div>
  )
}

// Gerar páginas estáticas para todos os polos/igrejas
export function generateStaticParams() {
  const params: { polo: string; igreja: string }[] = []

  Object.entries(POLOS_IGREJAS).forEach(([poloId, poloData]) => {
    poloData.igrejas.forEach((igreja) => {
      params.push({
        polo: poloId,
        igreja: igreja.id,
      })
    })
  })

  return params
}
