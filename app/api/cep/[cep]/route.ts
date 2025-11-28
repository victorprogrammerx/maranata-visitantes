import { type NextRequest, NextResponse } from "next/server"

interface RouteContext {
  params: Promise<{
    cep: string
  }>
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { cep } = await context.params

  try {
    // Remover caracteres não numéricos
    const cepLimpo = cep.replace(/\D/g, "")

    if (cepLimpo.length !== 8) {
      return NextResponse.json({ error: "CEP inválido" }, { status: 400 })
    }

    // Buscar CEP na API ViaCEP
    const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
    const data = await response.json()

    if (data.erro) {
      return NextResponse.json({ error: "CEP não encontrado" }, { status: 404 })
    }

    return NextResponse.json({
      cep: data.cep,
      logradouro: data.logradouro,
      complemento: data.complemento,
      bairro: data.bairro,
      cidade: data.localidade,
      estado: data.uf,
    })
  } catch (error) {
    console.error("[v0] Erro ao buscar CEP:", error)
    return NextResponse.json({ error: "Erro ao buscar CEP" }, { status: 500 })
  }
}
