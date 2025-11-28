export const POLOS_IGREJAS = {
  "polo-centro": {
    nome: "Polo Centro",
    igrejas: [
      { id: "icm-central", nome: "ICM Central" },
      { id: "icm-centro-2", nome: "ICM Centro 2" },
      { id: "icm-centro-3", nome: "ICM Centro 3" },
    ],
  },
  "polo-norte": {
    nome: "Polo Norte",
    igrejas: [
      { id: "icm-norte-1", nome: "ICM Norte 1" },
      { id: "icm-norte-2", nome: "ICM Norte 2" },
    ],
  },
  "polo-sul": {
    nome: "Polo Sul",
    igrejas: [
      { id: "icm-sul", nome: "ICM Sul" },
      { id: "icm-sul-2", nome: "ICM Sul 2" },
    ],
  },
  "polo-leste": {
    nome: "Polo Leste",
    igrejas: [
      { id: "icm-leste-1", nome: "ICM Leste 1" },
      { id: "icm-leste-2", nome: "ICM Leste 2" },
    ],
  },
  "bela-aurora": {
    nome: "Polo de Bela Aurora",
    igrejas: [
      { id: "bela-aurora-1", nome: "Bela Aurora 1" },
      { id: "bela-aurora-2", nome: "Bela Aurora 2" },
      { id: "bela-aurora-3", nome: "Bela Aurora 3" },
      { id: "bela-aurora-4", nome: "Bela Aurora 4" },
      { id: "bela-aurora-5", nome: "Bela Aurora 5" },
      { id: "bela-aurora-6", nome: "Bela Aurora 6" },
      { id: "bela-aurora-7", nome: "Bela Aurora 7" },
    ],
  },
  "vale-esperanca": {
    nome: "Polo Vale Esperança",
    igrejas: [
      { id: "vale-esperanca", nome: "Vale Esperança" },
      { id: "ferro-e-aco", nome: "Ferro e Aço" },
      { id: "boa-sorte-1", nome: "Boa Sorte 1" },
      { id: "boa-sorte-2", nome: "Boa Sorte 2" },
      { id: "boa-sorte-3", nome: "Boa Sorte 3" },
      { id: "sao-conrado", nome: "São Conrado" },
    ],
  },
  "vista-mar": {
    nome: "Polo Vista Mar",
    igrejas: [
      { id: "vista-mar", nome: "Vista Mar" },
      { id: "bandeirantes-1", nome: "Bandeirantes 1" },
      { id: "bandeirantes-2", nome: "Bandeirantes 2" },
      { id: "valparaiso", nome: "Valparaíso" },
      { id: "ipiranga", nome: "Ipiranga" },
      { id: "sotelandia-1", nome: "Sotelandia 1" },
      { id: "sotelandia-2", nome: "Sotelandia 2" },
    ],
  },
} as const

export type PoloId = keyof typeof POLOS_IGREJAS

export function getPoloNome(poloId: string): string | null {
  if (poloId in POLOS_IGREJAS) {
    return POLOS_IGREJAS[poloId as PoloId].nome
  }
  return null
}

export function getIgrejaNome(poloId: string, igrejaId: string): string | null {
  if (poloId in POLOS_IGREJAS) {
    const polo = POLOS_IGREJAS[poloId as PoloId]
    const igreja = polo.igrejas.find((i) => i.id === igrejaId)
    return igreja?.nome || null
  }
  return null
}

export function getAllPolos() {
  return Object.entries(POLOS_IGREJAS).map(([id, data]) => ({
    id,
    nome: data.nome,
    igrejas: data.igrejas,
  }))
}
