import Database from "better-sqlite3"
import path from "path"
import fs from "fs"

const dbPath = path.join(process.cwd(), "data", "visitantes.db")

// Criar diretório data se não existir
const dataDir = path.dirname(dbPath)
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
}

const db = new Database(dbPath)

// Habilitar WAL mode para melhor performance
db.pragma("journal_mode = WAL")

// Inicializar tabelas
export function initDatabase() {
  // Tabela de visitantes
  db.exec(`
    CREATE TABLE IF NOT EXISTS visitantes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      telefone TEXT NOT NULL,
      endereco TEXT NOT NULL,
      cep TEXT NOT NULL,
      cidade TEXT,
      estado TEXT,
      polo TEXT NOT NULL,
      igreja TEXT NOT NULL,
      aceita_visita INTEGER NOT NULL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  // Tabela de acessos para analytics
  db.exec(`
    CREATE TABLE IF NOT EXISTS acessos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      polo TEXT NOT NULL,
      igreja TEXT NOT NULL,
      user_agent TEXT,
      ip_address TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  console.log("[v0] Database initialized successfully")
}

// Registrar visitante
export function createVisitante(data: {
  nome: string
  telefone: string
  endereco: string
  cep: string
  cidade?: string
  estado?: string
  polo: string
  igreja: string
  aceita_visita: boolean
}) {
  const stmt = db.prepare(`
    INSERT INTO visitantes (nome, telefone, endereco, cep, cidade, estado, polo, igreja, aceita_visita)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)

  return stmt.run(
    data.nome,
    data.telefone,
    data.endereco,
    data.cep,
    data.cidade || "",
    data.estado || "",
    data.polo,
    data.igreja,
    data.aceita_visita ? 1 : 0,
  )
}

// Registrar acesso
export function createAcesso(data: {
  polo: string
  igreja: string
  user_agent?: string
  ip_address?: string
}) {
  const stmt = db.prepare(`
    INSERT INTO acessos (polo, igreja, user_agent, ip_address)
    VALUES (?, ?, ?, ?)
  `)

  return stmt.run(data.polo, data.igreja, data.user_agent || "", data.ip_address || "")
}

// Obter todos visitantes
export function getAllVisitantes() {
  const stmt = db.prepare("SELECT * FROM visitantes ORDER BY created_at DESC")
  return stmt.all()
}

// Obter visitantes por polo/igreja
export function getVisitantesByPoloIgreja(polo: string, igreja: string) {
  const stmt = db.prepare("SELECT * FROM visitantes WHERE polo = ? AND igreja = ? ORDER BY created_at DESC")
  return stmt.all(polo, igreja)
}

// Estatísticas gerais
export function getStats() {
  const totalVisitantes = db.prepare("SELECT COUNT(*) as count FROM visitantes").get() as { count: number }
  const totalAcessos = db.prepare("SELECT COUNT(*) as count FROM acessos").get() as { count: number }
  const aceitamVisita = db.prepare("SELECT COUNT(*) as count FROM visitantes WHERE aceita_visita = 1").get() as {
    count: number
  }
  const naoAceitamVisita = db.prepare("SELECT COUNT(*) as count FROM visitantes WHERE aceita_visita = 0").get() as {
    count: number
  }

  const visitantesPorPolo = db
    .prepare(`
    SELECT polo, COUNT(*) as count 
    FROM visitantes 
    GROUP BY polo 
    ORDER BY count DESC
  `)
    .all()

  const visitantesPorIgreja = db
    .prepare(`
    SELECT polo, igreja, COUNT(*) as count 
    FROM visitantes 
    GROUP BY polo, igreja 
    ORDER BY count DESC
  `)
    .all()

  return {
    totalVisitantes: totalVisitantes.count,
    totalAcessos: totalAcessos.count,
    aceitamVisita: aceitamVisita.count,
    naoAceitamVisita: naoAceitamVisita.count,
    visitantesPorPolo,
    visitantesPorIgreja,
  }
}

export default db
