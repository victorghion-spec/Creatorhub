# ============================================================================
# Script para gerar executável do CreatorHub (Next.js)
# ============================================================================
# Este script compila o Next.js e gera um executável Windows
# ============================================================================

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  CreatorHub - Gerar Executável" -ForegroundColor Cyan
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

# Opção 1: Usar pkg (Recomendado para Next.js standalone)
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Opção 1: Usando PKG" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "O PKG empacota Node.js junto com seu aplicativo." -ForegroundColor White
Write-Host ""

$usePkg = Read-Host "Deseja usar PKG? (S/N)"

if ($usePkg -eq "S" -or $usePkg -eq "s") {
    Write-Host ""
    Write-Host "Instalando dependências..." -ForegroundColor Yellow
    npm install 2>&1 | Out-Null
    
    Write-Host ""
    Write-Host "Fazendo build do Next.js..." -ForegroundColor Yellow
    npm run build
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host ""
        Write-Host "❌ Erro ao fazer build do Next.js!" -ForegroundColor Red
        exit 1
    }
    
    Write-Host ""
    Write-Host "Instalando pkg globalmente (se necessário)..." -ForegroundColor Yellow
    npm install -g pkg 2>&1 | Out-Null
    
    Write-Host ""
    Write-Host "Configurando Next.js para standalone..." -ForegroundColor Yellow
    
    # Verificar se precisa atualizar next.config.js
    $nextConfig = Get-Content "next.config.js" -Raw
    if ($nextConfig -notmatch "output.*standalone") {
        Write-Host ""
        Write-Host "⚠️  Aviso: next.config.js precisa da opção 'output: standalone'" -ForegroundColor Yellow
        Write-Host "Adicione esta linha ao next.config.js:" -ForegroundColor White
        Write-Host "  output: 'standalone'," -ForegroundColor Gray
        Write-Host ""
        $continue = Read-Host "Continuar mesmo assim? (S/N)"
        if ($continue -ne "S" -and $continue -ne "s") {
            exit 1
        }
    }
    
    # Criar pasta dist se não existir
    if (-not (Test-Path "dist")) {
        New-Item -ItemType Directory -Path "dist" | Out-Null
    }
    
    Write-Host ""
    Write-Host "Gerando executável com PKG..." -ForegroundColor Yellow
    Write-Host "Isso pode levar alguns minutos..." -ForegroundColor Gray
    
    # Criar script de entrada temporário
    $entryScript = @"
const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');

const dev = false;
const hostname = 'localhost';
const port = 3000;

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('internal server error');
    }
  }).listen(port, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://${hostname}:${port}`);
    // Abrir navegador automaticamente
    const { exec } = require('child_process');
    exec(`start http://localhost:${port}`);
  });
});
"@
    
    $entryScript | Out-File -FilePath "server-entry.js" -Encoding UTF8
    
    pkg . --target node18-win-x64 --output dist/CreatorHub.exe --options max-old-space-size=4096
    
    if ($LASTEXITCODE -eq 0 -and (Test-Path "dist\CreatorHub.exe")) {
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
        Write-Host "3. Compile o instalador (F9)" -ForegroundColor White
        Write-Host ""
    } else {
        Write-Host ""
        Write-Host "❌ Erro ao gerar executável com PKG" -ForegroundColor Red
        Write-Host ""
        Write-Host "Alternativa: Use Electron (veja a Opção 2)" -ForegroundColor Yellow
    }
    
    # Limpar arquivo temporário
    if (Test-Path "server-entry.js") {
        Remove-Item "server-entry.js"
    }
}

# Opção 2: Usar Electron
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Opção 2: Usando Electron" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "O Electron cria um aplicativo desktop nativo." -ForegroundColor White
Write-Host ""

$useElectron = Read-Host "Deseja usar Electron? (S/N)"

if ($useElectron -eq "S" -or $useElectron -eq "s") {
    Write-Host ""
    Write-Host "Instalando Electron..." -ForegroundColor Yellow
    npm install --save-dev electron electron-builder 2>&1 | Out-Null
    
    Write-Host ""
    Write-Host "⚠️  Configuração manual necessária:" -ForegroundColor Yellow
    Write-Host "Para usar Electron, você precisa:" -ForegroundColor White
    Write-Host "1. Criar um arquivo main.js (processo principal Electron)" -ForegroundColor White
    Write-Host "2. Configurar package.json com scripts do Electron" -ForegroundColor White
    Write-Host "3. Executar: npm run electron-build" -ForegroundColor White
    Write-Host ""
    Write-Host "Consulte: https://www.electronjs.org/docs/latest/tutorial/quick-start" -ForegroundColor Gray
}

Write-Host ""
Write-Host "Script concluído!" -ForegroundColor Green

