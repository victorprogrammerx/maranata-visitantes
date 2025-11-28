# Script para enviar projeto ao GitHub
# Execute este script no PowerShell

Write-Host "🚀 Preparando para enviar ao GitHub..." -ForegroundColor Green

# Verificar se Git está instalado
try {
    $gitVersion = git --version
    Write-Host "✅ Git encontrado: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Git não encontrado!" -ForegroundColor Red
    Write-Host "Por favor, instale o Git: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

# Inicializar repositório Git (se não existir)
if (-not (Test-Path .git)) {
    Write-Host "📦 Inicializando repositório Git..." -ForegroundColor Cyan
    git init
    git branch -M main
} else {
    Write-Host "✅ Repositório Git já existe" -ForegroundColor Green
}

# Adicionar remote (se não existir)
$remoteExists = git remote get-url origin 2>$null
if (-not $remoteExists) {
    Write-Host "🔗 Adicionando remote do GitHub..." -ForegroundColor Cyan
    git remote add origin https://github.com/victorprogrammerx/maranata-visitantes.git
} else {
    Write-Host "✅ Remote já configurado" -ForegroundColor Green
    Write-Host "Atualizando remote..." -ForegroundColor Cyan
    git remote set-url origin https://github.com/victorprogrammerx/maranata-visitantes.git
}

# Adicionar todos os arquivos
Write-Host "📝 Adicionando arquivos..." -ForegroundColor Cyan
git add .

# Fazer commit
Write-Host "💾 Fazendo commit..." -ForegroundColor Cyan
git commit -m "Initial commit - Sistema de cadastro de visitantes"

# Enviar para GitHub
Write-Host "🚀 Enviando para GitHub..." -ForegroundColor Cyan
git push -u origin main

Write-Host ""
Write-Host "✅ Concluído! Seu código está no GitHub!" -ForegroundColor Green
Write-Host "🔗 https://github.com/victorprogrammerx/maranata-visitantes" -ForegroundColor Cyan

