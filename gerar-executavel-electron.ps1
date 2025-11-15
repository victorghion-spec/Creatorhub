# ============================================================================
# Script para gerar executável do CreatorHub usando Electron
# ============================================================================
# Este script cria um executável desktop que abre o Next.js com logo animada
# ============================================================================

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  CreatorHub - Gerar Executável Electron" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Verificar se estamos na pasta correta
if (-not (Test-Path "package.json")) {
    Write-Host "❌ Erro: package.json não encontrado!" -ForegroundColor Red
    Write-Host "Execute este script na pasta C:\CreatorHub" -ForegroundColor Yellow
    exit 1
}

# Verificar Node.js
Write-Host "Verificando Node.js..." -ForegroundColor Yellow
if (Get-Command node -ErrorAction SilentlyContinue) {
    $nodeVersion = node --version
    Write-Host "✓ Node.js encontrado: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "❌ Node.js não encontrado!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Por favor, instale o Node.js:" -ForegroundColor Yellow
    Write-Host "1. Acesse: https://nodejs.org/" -ForegroundColor White
    Write-Host "2. Baixe e instale a versão LTS" -ForegroundColor White
    Write-Host "3. Execute este script novamente" -ForegroundColor White
    Write-Host ""
    exit 1
}

# Verificar npm
Write-Host "Verificando npm..." -ForegroundColor Yellow
if (Get-Command npm -ErrorAction SilentlyContinue) {
    $npmVersion = npm --version
    Write-Host "✓ npm encontrado: $npmVersion" -ForegroundColor Green
} else {
    Write-Host "❌ npm não encontrado!" -ForegroundColor Red
    exit 1
}

Write-Host ""

# PASSO 1: Instalar dependências
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Passo 1: Instalando dependências" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Isso pode levar alguns minutos..." -ForegroundColor Gray

npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "❌ Erro ao instalar dependências!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Instalando Electron e electron-builder..." -ForegroundColor Yellow
npm install --save-dev electron electron-builder

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "❌ Erro ao instalar Electron!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "✓ Dependências instaladas!" -ForegroundColor Green

# PASSO 2: Build do Next.js
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Passo 2: Compilando Next.js" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Isso pode levar alguns minutos..." -ForegroundColor Gray

npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "❌ Erro ao compilar Next.js!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "✓ Next.js compilado!" -ForegroundColor Green

# PASSO 3: Verificar arquivos necessários
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Passo 3: Verificando arquivos" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$requiredFiles = @(
    "main.js",
    "preload.js",
    "server.js",
    "Logo_Creator_Hub.ico",
    ".next"
)

$missingFiles = @()
foreach ($file in $requiredFiles) {
    if (-not (Test-Path $file)) {
        $missingFiles += $file
        Write-Host "❌ Arquivo não encontrado: $file" -ForegroundColor Red
    } else {
        Write-Host "✓ $file" -ForegroundColor Green
    }
}

if ($missingFiles.Count -gt 0) {
    Write-Host ""
    Write-Host "❌ Faltam arquivos necessários!" -ForegroundColor Red
    exit 1
}

# PASSO 4: Gerar executável com Electron Builder
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Passo 4: Gerando executável" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Isso pode levar vários minutos..." -ForegroundColor Gray
Write-Host "Electron está empacotando a aplicação..." -ForegroundColor Gray
Write-Host ""

# Criar pasta dist se não existir
if (-not (Test-Path "dist")) {
    New-Item -ItemType Directory -Path "dist" | Out-Null
}

# Gerar executável portable
Write-Host "Gerando executável portable..." -ForegroundColor Yellow
npm run electron-pack

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "❌ Erro ao gerar executável!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Verifique os erros acima" -ForegroundColor Yellow
    exit 1
}

# Verificar se foi gerado
$exePath = "dist-electron\CreatorHub.exe"
$portablePath = "dist-electron\CreatorHub-1.0.0-win-x64\CreatorHub.exe"

if (Test-Path $portablePath) {
    # Copiar para dist
    Copy-Item $portablePath "dist\CreatorHub.exe" -Force
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "  ✓ Executável gerado com sucesso!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Localização: dist\CreatorHub.exe" -ForegroundColor White
    Write-Host ""
    Write-Host "Próximo passo:" -ForegroundColor Yellow
    Write-Host "1. Abra o Inno Setup Compiler" -ForegroundColor White
    Write-Host "2. Abra o arquivo setup.iss" -ForegroundColor White
    Write-Host "3. DESCOMENTE as linhas do executável e ícones" -ForegroundColor White
    Write-Host "4. Compile o instalador (F9)" -ForegroundColor White
    Write-Host ""
} elseif (Test-Path "dist-electron\CreatorHub-*.exe") {
    $exe = Get-ChildItem "dist-electron\CreatorHub-*.exe" | Select-Object -First 1
    Copy-Item $exe.FullName "dist\CreatorHub.exe" -Force
    Write-Host ""
    Write-Host "✓ Executável gerado em: dist\CreatorHub.exe" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "⚠️  Executável pode ter sido gerado em outra localização" -ForegroundColor Yellow
    Write-Host "Verifique a pasta: dist-electron\" -ForegroundColor White
}

Write-Host ""
Write-Host "Script concluído!" -ForegroundColor Green


