// Mapeamento de nomes amigáveis
const POLO_NAMES = {
  "bela-aurora": "Bela Aurora",
  "vale-esperanca": "Vale Esperança",
  "vista-mar": "Vista Mar",
}

const IGREJA_NAMES = {
  "icm-central": "ICM Central",
  "icm-norte": "ICM Norte",
  "icm-sul": "ICM Sul",
  "icm-leste": "ICM Leste",
  "icm-oeste": "ICM Oeste",
}

// Carregar estatísticas
async function loadStats() {
  try {
    const response = await fetch("../api/get_stats.php")
    const data = await response.json()

    if (data.success) {
      const stats = data.stats

      // Atualizar cards principais
      document.getElementById("total-acessos").textContent = stats.total_acessos
      document.getElementById("total-cadastros").textContent = stats.total_cadastros
      document.getElementById("aceitam-visita").textContent = stats.aceitam_visita
      document.getElementById("nao-aceitam-visita").textContent = stats.nao_aceitam_visita

      // Estatísticas por polo
      renderStatsPolo(stats.cadastros_por_polo, stats.acessos_por_polo)

      // Visitantes recentes
      renderRecentVisitors(stats.visitantes_recentes)
    }
  } catch (error) {
    console.error("Erro ao carregar estatísticas:", error)
  }
}

// Renderizar estatísticas por polo
function renderStatsPolo(cadastros, acessos) {
  const container = document.getElementById("stats-polo")

  let html = '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">'

  const polos = [...new Set([...cadastros.map((c) => c.polo), ...acessos.map((a) => a.polo)])]

  polos.forEach((polo) => {
    const cadastrosCount = cadastros.find((c) => c.polo === polo)?.total || 0
    const acessosCount = acessos.find((a) => a.polo === polo)?.total || 0
    const poloName = POLO_NAMES[polo] || polo

    html += `
            <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; text-align: center;">
                <h3 style="color: #1a1f3a; margin-bottom: 15px; font-size: 1.2rem;">${poloName}</h3>
                <p style="color: #666; margin-bottom: 5px;"><strong>${acessosCount}</strong> acessos</p>
                <p style="color: #666;"><strong>${cadastrosCount}</strong> cadastros</p>
            </div>
        `
  })

  html += "</div>"
  container.innerHTML = html
}

// Renderizar visitantes recentes
function renderRecentVisitors(visitantes) {
  const tbody = document.getElementById("recent-visitors")

  if (visitantes.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="5" style="text-align: center; padding: 30px;">Nenhum cadastro realizado ainda.</td></tr>'
    return
  }

  const html = visitantes
    .map(
      (v) => `
        <tr>
            <td>${v.nome}</td>
            <td>${v.telefone}</td>
            <td>${POLO_NAMES[v.polo] || v.polo} / ${IGREJA_NAMES[v.igreja] || v.igreja}</td>
            <td>
                <span class="badge ${v.aceita_visita == 1 ? "badge-success" : "badge-danger"}">
                    ${v.aceita_visita == 1 ? "SIM" : "NÃO"}
                </span>
            </td>
            <td>${formatDate(v.data_cadastro)}</td>
        </tr>
    `,
    )
    .join("")

  tbody.innerHTML = html
}

// Carregar visitantes com filtros
async function loadVisitors() {
  const polo = document.getElementById("filter-polo").value
  const igreja = document.getElementById("filter-igreja").value
  const aceitaVisita = document.getElementById("filter-visita").value

  let url = "../api/get_visitors.php?"
  if (polo) url += `polo=${polo}&`
  if (igreja) url += `igreja=${igreja}&`
  if (aceitaVisita !== "") url += `aceita_visita=${aceitaVisita}&`

  try {
    const response = await fetch(url)
    const data = await response.json()

    if (data.success) {
      renderVisitors(data.visitantes)
    }
  } catch (error) {
    console.error("Erro ao carregar visitantes:", error)
  }
}

// Renderizar tabela de visitantes
function renderVisitors(visitantes) {
  const tbody = document.getElementById("visitors-table")

  if (visitantes.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="7" style="text-align: center; padding: 30px;">Nenhum visitante encontrado com os filtros selecionados.</td></tr>'
    return
  }

  const html = visitantes
    .map(
      (v) => `
        <tr>
            <td><strong>${v.nome}</strong></td>
            <td>${v.telefone}</td>
            <td>${v.cidade ? v.cidade + "/" + v.estado : "-"}</td>
            <td>${POLO_NAMES[v.polo] || v.polo}</td>
            <td>${IGREJA_NAMES[v.igreja] || v.igreja}</td>
            <td>
                <span class="badge ${v.aceita_visita == 1 ? "badge-success" : "badge-danger"}">
                    ${v.aceita_visita == 1 ? "SIM" : "NÃO"}
                </span>
            </td>
            <td>${formatDate(v.data_cadastro)}</td>
        </tr>
    `,
    )
    .join("")

  tbody.innerHTML = html
}

// Exportar para Excel (CSV)
async function exportVisitors() {
  const polo = document.getElementById("filter-polo").value
  const igreja = document.getElementById("filter-igreja").value
  const aceitaVisita = document.getElementById("filter-visita").value

  let url = "../api/get_visitors.php?"
  if (polo) url += `polo=${polo}&`
  if (igreja) url += `igreja=${igreja}&`
  if (aceitaVisita !== "") url += `aceita_visita=${aceitaVisita}&`

  try {
    const response = await fetch(url)
    const data = await response.json()

    if (data.success) {
      const visitantes = data.visitantes

      // Criar CSV
      let csv =
        "Nome,Telefone,CEP,Endereço,Número,Complemento,Bairro,Cidade,Estado,Aceita Visita,Polo,Igreja,Data Cadastro\n"

      visitantes.forEach((v) => {
        csv += `"${v.nome}","${v.telefone}","${v.cep}","${v.endereco}","${v.numero}","${v.complemento}","${v.bairro}","${v.cidade}","${v.estado}","${v.aceita_visita == 1 ? "SIM" : "NÃO"}","${POLO_NAMES[v.polo] || v.polo}","${IGREJA_NAMES[v.igreja] || v.igreja}","${formatDate(v.data_cadastro)}"\n`
      })

      // Download
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
      const link = document.createElement("a")
      link.href = URL.createObjectURL(blob)
      link.download = `visitantes_${new Date().getTime()}.csv`
      link.click()
    }
  } catch (error) {
    console.error("Erro ao exportar:", error)
    alert("Erro ao exportar dados")
  }
}

// Formatar data
function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleString("pt-BR")
}

// Atualizar select de igrejas baseado no polo
document.getElementById("filter-polo").addEventListener("change", (e) => {
  const polo = e.target.value
  const igrejaSelect = document.getElementById("filter-igreja")

  // Limpar opções
  igrejaSelect.innerHTML = '<option value="">Todas as Igrejas</option>'

  // Adicionar igrejas do polo (você pode customizar isso)
  if (polo === "bela-aurora") {
    igrejaSelect.innerHTML += '<option value="icm-central">ICM Central</option>'
    igrejaSelect.innerHTML += '<option value="icm-norte">ICM Norte</option>'
  } else if (polo === "vale-esperanca") {
    igrejaSelect.innerHTML += '<option value="icm-sul">ICM Sul</option>'
    igrejaSelect.innerHTML += '<option value="icm-leste">ICM Leste</option>'
  } else if (polo === "vista-mar") {
    igrejaSelect.innerHTML += '<option value="icm-oeste">ICM Oeste</option>'
  }
})

// Inicializar
document.addEventListener("DOMContentLoaded", () => {
  loadStats()
  loadVisitors()

  // Atualizar a cada 30 segundos
  setInterval(() => {
    loadStats()
    loadVisitors()
  }, 30000)
})
