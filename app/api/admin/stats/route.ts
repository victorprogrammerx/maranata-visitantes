import { NextResponse } from "next/server"
import { initDatabase, getStats } from "@/lib/db"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    initDatabase()
    const stats = getStats()
    return NextResponse.json(stats)
  } catch (error) {
    console.error("[v0] Erro ao buscar estatísticas:", error)
    return NextResponse.json({ error: "Erro ao buscar estatísticas" }, { status: 500 })
  }
}
