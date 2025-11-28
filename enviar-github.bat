@echo off
echo 🚀 Preparando para enviar ao GitHub...
echo.

REM Verificar se Git está instalado
git --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Git não encontrado!
    echo Por favor, instale o Git: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo ✅ Git encontrado
echo.

REM Inicializar repositório Git (se não existir)
if not exist .git (
    echo 📦 Inicializando repositório Git...
    git init
    git branch -M main
) else (
    echo ✅ Repositório Git já existe
)

echo.

REM Adicionar remote
echo 🔗 Configurando remote do GitHub...
git remote remove origin 2>nul
git remote add origin https://github.com/victorprogrammerx/maranata-visitantes.git

echo.

REM Adicionar todos os arquivos
echo 📝 Adicionando arquivos...
git add .

echo.

REM Fazer commit
echo 💾 Fazendo commit...
git commit -m "Initial commit - Sistema de cadastro de visitantes"

echo.

REM Enviar para GitHub
echo 🚀 Enviando para GitHub...
git push -u origin main

echo.
echo ✅ Concluído! Seu código está no GitHub!
echo 🔗 https://github.com/victorprogrammerx/maranata-visitantes
echo.
pause

