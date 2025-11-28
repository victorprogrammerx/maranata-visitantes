// Detectar polo e igreja pela URL
function getChurchInfo() {
  const path = window.location.pathname
  const parts = path.split("/").filter((p) => p)

  // Esperado: visitantes/[polo]/[igreja]/index.html
  const poloIndex = parts.indexOf("visitantes") + 1
  const polo = parts[poloIndex] || ""
  const igreja = parts[poloIndex + 1] || ""

  return { polo, igreja }
}

// Registrar acesso
async function registerAccess() {
  const { polo, igreja } = getChurchInfo()

  try {
    await fetch(`../../api/register_access.php?polo=${polo}&igreja=${igreja}`)
  } catch (error) {
    console.error("Erro ao registrar acesso:", error)
  }
}

// Buscar CEP
async function buscarCEP(cep) {
  cep = cep.replace(/\D/g, "")

  if (cep.length !== 8) return

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
    const data = await response.json()

    if (!data.erro) {
      document.getElementById("endereco").value = data.logradouro || ""
      document.getElementById("bairro").value = data.bairro || ""
      document.getElementById("cidade").value = data.localidade || ""
      document.getElementById("estado").value = data.uf || ""

      // Focar no campo de número
      document.getElementById("numero").focus()
    } else {
      alert("CEP não encontrado. Por favor, preencha o endereço manualmente.")
    }
  } catch (error) {
    console.error("Erro ao buscar CEP:", error)
  }
}

// Formatar CEP
function formatarCEP(input) {
  let value = input.value.replace(/\D/g, "")
  if (value.length > 5) {
    value = value.substring(0, 5) + "-" + value.substring(5, 8)
  }
  input.value = value
}

// Formatar telefone
function formatarTelefone(input) {
  let value = input.value.replace(/\D/g, "")

  if (value.length <= 10) {
    // (00) 0000-0000
    if (value.length > 6) {
      value = "(" + value.substring(0, 2) + ") " + value.substring(2, 6) + "-" + value.substring(6)
    } else if (value.length > 2) {
      value = "(" + value.substring(0, 2) + ") " + value.substring(2)
    }
  } else {
    // (00) 00000-0000
    value = "(" + value.substring(0, 2) + ") " + value.substring(2, 7) + "-" + value.substring(7, 11)
  }

  input.value = value
}

// Submeter formulário
async function submitForm(event) {
  event.preventDefault()

  const form = event.target
  const submitBtn = form.querySelector(".btn-submit")
  const btnText = submitBtn.querySelector(".btn-text")
  const btnLoader = submitBtn.querySelector(".btn-loader")

  // Desabilitar botão
  submitBtn.disabled = true
  btnText.style.display = "none"
  btnLoader.style.display = "inline"

  const { polo, igreja } = getChurchInfo()

  const formData = {
    nome: form.nome.value,
    telefone: form.telefone.value,
    cep: form.cep.value,
    endereco: form.endereco.value,
    numero: form.numero.value,
    complemento: form.complemento.value,
    bairro: form.bairro.value,
    cidade: form.cidade.value,
    estado: form.estado.value,
    aceita_visita: form.aceita_visita.checked,
    polo: polo,
    igreja: igreja,
  }

  try {
    const response = await fetch("../../api/save_visitor.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })

    const result = await response.json()

    if (result.success) {
      // Ocultar formulário e mostrar mensagem de sucesso
      form.style.display = "none"
      document.getElementById("success-message").style.display = "block"
      document.querySelector(".welcome-message").style.display = "none"

      // Scroll para o topo
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      alert("Erro ao salvar cadastro: " + result.message)
      submitBtn.disabled = false
      btnText.style.display = "inline"
      btnLoader.style.display = "none"
    }
  } catch (error) {
    console.error("Erro:", error)
    alert("Erro ao enviar cadastro. Por favor, tente novamente.")
    submitBtn.disabled = false
    btnText.style.display = "inline"
    btnLoader.style.display = "none"
  }
}

// Inicializar página
document.addEventListener("DOMContentLoaded", () => {
  // Registrar acesso
  registerAccess()

  // Configurar eventos do formulário
  const form = document.getElementById("visitor-form")
  if (form) {
    form.addEventListener("submit", submitForm)

    // CEP
    const cepInput = document.getElementById("cep")
    if (cepInput) {
      cepInput.addEventListener("input", (e) => formatarCEP(e.target))
      cepInput.addEventListener("blur", (e) => {
        const cep = e.target.value.replace(/\D/g, "")
        if (cep.length === 8) {
          buscarCEP(cep)
        }
      })
    }

    // Telefone
    const telefoneInput = document.getElementById("telefone")
    if (telefoneInput) {
      telefoneInput.addEventListener("input", (e) => formatarTelefone(e.target))
    }

    // Estado em maiúsculas
    const estadoInput = document.getElementById("estado")
    if (estadoInput) {
      estadoInput.addEventListener("input", (e) => {
        e.target.value = e.target.value.toUpperCase()
      })
    }
  }
})
