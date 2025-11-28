"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Loader2, CheckCircle2 } from "lucide-react"
import Image from "next/image"

interface FormularioVisitanteProps {
  polo: string
  igreja: string
  poloNome: string
  igrejaNome: string
}

export default function FormularioVisitante({ polo, igreja, poloNome, igrejaNome }: FormularioVisitanteProps) {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [buscandoCep, setBuscandoCep] = useState(false)
  const [formData, setFormData] = useState({
    nome: "",
    telefone: "",
    cep: "",
    endereco: "",
    cidade: "",
    estado: "",
    aceita_visita: false,
  })

  const formatarTelefone = (valor: string) => {
    const numeros = valor.replace(/\D/g, "")
    if (numeros.length <= 10) {
      return numeros.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3")
    }
    return numeros.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3")
  }

  const formatarCep = (valor: string) => {
    const numeros = valor.replace(/\D/g, "")
    return numeros.replace(/(\d{5})(\d{0,3})/, "$1-$2")
  }

  const buscarCep = async (cep: string) => {
    const cepLimpo = cep.replace(/\D/g, "")
    if (cepLimpo.length !== 8) return

    setBuscandoCep(true)
    try {
      const response = await fetch(`/api/cep/${cepLimpo}`)
      if (response.ok) {
        const data = await response.json()
        setFormData((prev) => ({
          ...prev,
          endereco: `${data.logradouro}${data.complemento ? ", " + data.complemento : ""}, ${data.bairro}`,
          cidade: data.cidade,
          estado: data.estado,
        }))
      } else {
        toast({
          title: "CEP não encontrado",
          description: "Por favor, verifique o CEP digitado.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Erro ao buscar CEP:", error)
      toast({
        title: "Erro ao buscar CEP",
        description: "Tente novamente mais tarde.",
        variant: "destructive",
      })
    } finally {
      setBuscandoCep(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/visitantes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          polo,
          igreja,
        }),
      })

      if (response.ok) {
        setSuccess(true)
        toast({
          title: "Cadastro realizado!",
          description: "Seu cadastro foi registrado com sucesso.",
        })

        // Resetar formulário após 3 segundos
        setTimeout(() => {
          setFormData({
            nome: "",
            telefone: "",
            cep: "",
            endereco: "",
            cidade: "",
            estado: "",
            aceita_visita: false,
          })
          setSuccess(false)
        }, 3000)
      } else {
        const error = await response.json()
        toast({
          title: "Erro no cadastro",
          description: error.error || "Tente novamente mais tarde.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Erro ao enviar formulário:", error)
      toast({
        title: "Erro ao enviar",
        description: "Verifique sua conexão e tente novamente.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <Card className="w-full max-w-md bg-white/10 backdrop-blur-sm border-[#d4af37]/30 p-8">
          <div className="text-center">
            <CheckCircle2 className="w-20 h-20 text-[#d4af37] mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Cadastro Realizado!</h2>
            <p className="text-white/80">Obrigado por se registrar para o evento.</p>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-md mx-auto">
        <div className="relative w-full h-48 mb-6 rounded-xl overflow-hidden shadow-2xl">
          <Image
            src="/images/banner-evento.jpeg"
            alt="Trombetas e Festas 2025"
            fill
            className="object-cover"
            priority
          />
        </div>

        <Card className="bg-white/10 backdrop-blur-sm border-[#d4af37]/30 p-6 mb-6">
          <h1 className="text-2xl font-bold text-[#d4af37] mb-1 text-center">{igrejaNome}</h1>
          <p className="text-white/80 text-center text-sm">{poloNome}</p>
        </Card>

        <Card className="bg-white/10 backdrop-blur-sm border-[#d4af37]/30 p-6">
          <h2 className="text-xl font-bold text-white mb-6 text-center">Cadastro de Visitante</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nome" className="text-white">
                Nome Completo *
              </Label>
              <Input
                id="nome"
                type="text"
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                required
                className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                placeholder="Digite seu nome completo"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="telefone" className="text-white">
                Telefone *
              </Label>
              <Input
                id="telefone"
                type="tel"
                value={formData.telefone}
                onChange={(e) => setFormData({ ...formData, telefone: formatarTelefone(e.target.value) })}
                required
                maxLength={15}
                className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                placeholder="(00) 00000-0000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cep" className="text-white">
                CEP *
              </Label>
              <Input
                id="cep"
                type="text"
                value={formData.cep}
                onChange={(e) => {
                  const cepFormatado = formatarCep(e.target.value)
                  setFormData({ ...formData, cep: cepFormatado })
                  if (cepFormatado.replace(/\D/g, "").length === 8) {
                    buscarCep(cepFormatado)
                  }
                }}
                required
                maxLength={9}
                disabled={buscandoCep}
                className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                placeholder="00000-000"
              />
              {buscandoCep && (
                <p className="text-xs text-[#d4af37] flex items-center gap-1">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  Buscando CEP...
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="endereco" className="text-white">
                Endereço *
              </Label>
              <Input
                id="endereco"
                type="text"
                value={formData.endereco}
                onChange={(e) => setFormData({ ...formData, endereco: e.target.value })}
                required
                className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                placeholder="Rua, número, complemento"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cidade" className="text-white">
                  Cidade
                </Label>
                <Input
                  id="cidade"
                  type="text"
                  value={formData.cidade}
                  onChange={(e) => setFormData({ ...formData, cidade: e.target.value })}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                  placeholder="Cidade"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="estado" className="text-white">
                  Estado
                </Label>
                <Input
                  id="estado"
                  type="text"
                  value={formData.estado}
                  onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
                  maxLength={2}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                  placeholder="UF"
                />
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-white/5 rounded-lg border border-white/20">
              <input
                id="aceita_visita"
                type="checkbox"
                checked={formData.aceita_visita}
                onChange={(e) => setFormData({ ...formData, aceita_visita: e.target.checked })}
                className="mt-1 w-4 h-4 rounded border-white/30 bg-white/20 text-[#d4af37] focus:ring-[#d4af37]"
              />
              <Label htmlFor="aceita_visita" className="text-white text-sm cursor-pointer">
                Aceito receber uma visita da igreja
              </Label>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#d4af37] to-[#f4d03f] hover:from-[#c49b2a] hover:to-[#d4af37] text-[#1a2332] font-bold text-lg h-12"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  Enviando...
                </>
              ) : (
                "Enviar Cadastro"
              )}
            </Button>
          </form>
        </Card>

        <p className="text-center text-white/60 text-xs mt-4">Seus dados serão utilizados apenas para fins do evento</p>
      </div>
    </div>
  )
}
