#!/bin/bash

echo "========================================"
echo "  CreatorHub - Gerar Executável Electron"
echo "========================================"
echo ""

# Verificar se estamos na pasta correta
if [ ! -f "package.json" ]; then
    echo "❌ Erro: package.json não encontrado!"
    echo "Execute este script na pasta C:\\CreatorHub"
    exit 1
fi

# Verificar Node.js
echo "Verificando Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✓ Node.js encontrado: $NODE_VERSION"
else
    echo "❌ Node.js não encontrado!"
    echo ""
    echo "Por favor, instale o Node.js:"
    echo "1. Acesse: https://nodejs.org/"
    echo "2. Baixe e instale a versão LTS"
    echo "3. Execute este script novamente"
    echo ""
    exit 1
fi

# Verificar npm
echo "Verificando npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "✓ npm encontrado: $NPM_VERSION"
else
    echo "❌ npm não encontrado!"
    exit 1
fi

echo ""

# PASSO 1: Instalar dependências
echo "========================================"
echo "  Passo 1: Instalando dependências"
echo "========================================"
echo ""
echo "Isso pode levar alguns minutos..."

npm install

if [ $? -ne 0 ]; then
    echo ""
    echo "❌ Erro ao instalar dependências!"
    exit 1
fi

echo ""
echo "Instalando Electron e electron-builder..."
npm install --save-dev electron electron-builder

if [ $? -ne 0 ]; then
    echo ""
    echo "❌ Erro ao instalar Electron!"
    exit 1
fi

echo ""
echo "✓ Dependências instaladas!"

# PASSO 2: Build do Next.js
echo ""
echo "========================================"
echo "  Passo 2: Compilando Next.js"
echo "========================================"
echo ""
echo "Isso pode levar alguns minutos..."

npm run build

if [ $? -ne 0 ]; then
    echo ""
    echo "❌ Erro ao compilar Next.js!"
    exit 1
fi

echo ""
echo "✓ Next.js compilado!"

# PASSO 3: Verificar arquivos necessários
echo ""
echo "========================================"
echo "  Passo 3: Verificando arquivos"
echo "========================================"
echo ""

REQUIRED_FILES=("main.js" "preload.js" "server.js" "Logo_Creator_Hub.ico")
MISSING_FILES=()

for file in "${REQUIRED_FILES[@]}"; do
    if [ ! -f "$file" ]; then
        MISSING_FILES+=("$file")
        echo "❌ Arquivo não encontrado: $file"
    else
        echo "✓ $file"
    fi
done

if [ -d ".next" ]; then
    echo "✓ .next"
else
    MISSING_FILES+=(".next")
    echo "❌ Pasta .next não encontrada"
fi

if [ ${#MISSING_FILES[@]} -gt 0 ]; then
    echo ""
    echo "❌ Faltam arquivos necessários!"
    exit 1
fi

# PASSO 4: Gerar executável com Electron Builder
echo ""
echo "========================================"
echo "  Passo 4: Gerando executável"
echo "========================================"
echo ""
echo "Isso pode levar vários minutos..."
echo "Electron está empacotando a aplicação..."
echo ""

# Criar pasta dist se não existir
if [ ! -d "dist" ]; then
    mkdir dist
fi

# Gerar executável portable
echo "Gerando executável portable..."
npm run electron-pack

if [ $? -ne 0 ]; then
    echo ""
    echo "❌ Erro ao gerar executável!"
    echo ""
    echo "Verifique os erros acima"
    exit 1
fi

# Verificar se foi gerado
if [ -f "dist-electron/CreatorHub-1.0.0-win-x64/CreatorHub.exe" ]; then
    # Copiar para dist
    cp "dist-electron/CreatorHub-1.0.0-win-x64/CreatorHub.exe" "dist/CreatorHub.exe"
    echo ""
    echo "========================================"
    echo "  ✓ Executável gerado com sucesso!"
    echo "========================================"
    echo ""
    echo "Localização: dist/CreatorHub.exe"
    echo ""
    echo "Próximo passo:"
    echo "1. Abra o Inno Setup Compiler"
    echo "2. Abra o arquivo setup.iss"
    echo "3. DESCOMENTE as linhas do executável e ícones"
    echo "4. Compile o instalador (F9)"
    echo ""
elif ls dist-electron/CreatorHub-*.exe 1> /dev/null 2>&1; then
    EXE=$(ls dist-electron/CreatorHub-*.exe | head -1)
    cp "$EXE" "dist/CreatorHub.exe"
    echo ""
    echo "✓ Executável gerado em: dist/CreatorHub.exe"
else
    echo ""
    echo "⚠️  Executável pode ter sido gerado em outra localização"
    echo "Verifique a pasta: dist-electron/"
fi

echo ""
echo "Script concluído!"


