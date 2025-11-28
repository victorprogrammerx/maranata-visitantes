import { type NextRequest, NextResponse } from "next/server"
import { initDatabase, createVisitante } from "@/lib/db"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validações
    if (!body.nome || !body.telefone || !body.endereco || !body.cep || !body.polo || !body.igreja) {
      return NextResponse.json({ error: "Todos os campos são obrigatórios" }, { status: 400 })
    }

    // Inicializar banco
    initDatabase()

    // Criar visitante
    const result = createVisitante({
      nome: body.nome,
      telefone: body.telefone,
      endereco: body.endereco,
      cep: body.cep,
      cidade: body.cidade,
      estado: body.estado,
      polo: body.polo,
      igreja: body.igreja,
      aceita_visita: body.aceita_visita || false,
    })

    return NextResponse.json({
      success: true,
      id: result.lastInsertRowid,
    })
  } catch (error) {
    console.error("[v0] Erro ao criar visitante:", error)
    return NextResponse.json({ error: "Erro ao registrar visitante" }, { status: 500 })
  }
}
