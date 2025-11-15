# 📦 Guia Completo - Inno Setup para CreatorHub

## 🎯 Passo a Passo para Criar o Instalador

### **PASSO 1: Gerar um GUID Único**

1. Acesse: **https://www.guidgenerator.com/**
2. Clique em **"Generate GUID"**
3. Você verá algo como: `B8A9C7D3-4F2E-6A1B-9C8D-5E7F3A2B1C4D`
4. **Copie APENAS o código** (sem chaves `{}`)

**Exemplo:**
```
GUID gerado: B8A9C7D3-4F2E-6A1B-9C8D-5E7F3A2B1C4D
```

5. No arquivo `setup.iss`, encontre a linha:
   ```iss
   AppId={{B8A9C7D3-4F2E-6A1B-9C8D-5E7F3A2B1C4D}}
   ```
6. **Substitua** `B8A9C7D3-4F2E-6A1B-9C8D-5E7F3A2B1C4D` pelo seu GUID
7. **Mantenha as chaves `{{}}`** ao redor do GUID!

**⚠️ IMPORTANTE:** Cada aplicativo deve ter um GUID único. Não reutilize o GUID de exemplo!

---

### **PASSO 2: Gerar o Executável**

Antes de criar o instalador, você precisa gerar o `.exe` do seu projeto Next.js:

```powershell
cd C:\CreatorHub
.\gerar-executavel.ps1
```

Siga as instruções na tela. O script vai:
1. Verificar se Node.js está instalado
2. Fazer build do Next.js
3. Gerar o executável usando PKG ou Electron
4. Salvar em `dist\CreatorHub.exe`

**Verifique se o arquivo foi criado:**
```powershell
Test-Path dist\CreatorHub.exe
```

Se retornar `True`, está tudo certo! ✅

---

### **PASSO 3: Preparar Arquivos de Ícone**

Você já tem:
- ✅ `Logo_Creator_Hub.ico` - Ícone principal
- ✅ `Logo_Creator_Hub.bmp` - Imagem BMP (opcional)

**Verificar ícone .ico:**
- O ícone deve ter múltiplas resoluções (16x16, 32x32, 48x48, 256x256)
- Se precisar converter, use: https://www.icoconverter.com/

**Sobre a imagem BMP (opcional):**
- Se você quer personalizar o instalador visualmente:
  - `WizardImageFile` deve ser **164x314 pixels**
  - `WizardSmallImageFile` deve ser **55x55 pixels**
- Se não tiver, comente essas linhas no `setup.iss` (já estão comentadas)

---

### **PASSO 4: Abrir o Inno Setup Compiler**

1. Abra o **Inno Setup Compiler** (não o Inno Setup, mas o **Compiler**)
2. Você verá uma tela inicial

---

### **PASSO 5: Abrir o Script**

1. No menu superior, clique em **File** (Arquivo)
2. Clique em **Open** (Abrir)
3. Navegue até: `C:\CreatorHub`
4. Selecione o arquivo **`setup.iss`**
5. Clique em **Abrir**

---

### **PASSO 6: Verificar Configurações**

Antes de compilar, verifique:

1. **GUID está configurado?**
   - Linha 18 do `setup.iss`
   - Deve ter um GUID único (você gerou no Passo 1)

2. **Caminho do executável está correto?**
   - Linha 70 do `setup.iss`
   - Deve ser: `Source: "dist\CreatorHub.exe"`
   - Verifique se o arquivo existe em `C:\CreatorHub\dist\CreatorHub.exe`

3. **Ícone está configurado?**
   - Linha 31 do `setup.iss`
   - Deve ser: `SetupIconFile=Logo_Creator_Hub.ico`
   - Verifique se o arquivo existe em `C:\CreatorHub\Logo_Creator_Hub.ico`

---

### **PASSO 7: Compilar o Instalador**

1. No menu superior, clique em **Build** (Compilar)
2. Clique em **Compile** (ou pressione **F9**)
3. Aguarde a compilação...

---

### **PASSO 8: Verificar Resultado**

Se tudo deu certo, você verá:
```
Compile [setup] succeeded.
```

E o instalador será criado em:
```
C:\CreatorHub\installer\CreatorHub-Setup.exe
```

---

## ⚠️ Problemas Comuns e Soluções

### ❌ Erro: "Source file not found: dist\CreatorHub.exe"

**Causa:** O executável não foi gerado ainda.

**Solução:**
1. Execute: `.\gerar-executavel.ps1`
2. Verifique se o arquivo existe: `dist\CreatorHub.exe`
3. Se não existir, verifique os erros no console

---

### ❌ Erro: "SetupIconFile not found: Logo_Creator_Hub.ico"

**Causa:** O arquivo de ícone não está no local esperado.

**Solução:**
1. Verifique se o arquivo existe em `C:\CreatorHub\Logo_Creator_Hub.ico`
2. Se estiver em outro lugar, ajuste o caminho no `setup.iss`:
   ```iss
   SetupIconFile=assets\icon.ico
   ```
3. Ou copie o arquivo para `C:\CreatorHub\`

---

### ❌ Erro: "Invalid GUID format"

**Causa:** O GUID está com formato incorreto.

**Solução:**
1. O GUID deve estar entre chaves duplas: `{{}}`
2. Formato correto: `{{XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX}}`
3. Exemplo: `{{B8A9C7D3-4F2E-6A1B-9C8D-5E7F3A2B1C4D}}`
4. Gere um novo GUID em: https://www.guidgenerator.com/

---

### ❌ Erro: "Compile failed" (sem mais detalhes)

**Causa:** Erro de sintaxe no script.

**Solução:**
1. Verifique se todas as linhas têm ponto-e-vírgula (`;`) quando necessário
2. Verifique se todas as aspas estão fechadas
3. Verifique se os caminhos estão corretos
4. Tente compilar novamente e leia a mensagem de erro completa

---

### ❌ Ícone não aparece no instalador

**Causa:** Configuração incorreta do ícone.

**Solução:**
1. Verifique se a linha `SetupIconFile` está correta
2. Verifique se o arquivo `.ico` existe
3. Verifique se o ícone tem múltiplas resoluções
4. Tente converter novamente usando: https://www.icoconverter.com/

---

### ❌ Layout não está customizado

**Causa:** As imagens BMP não estão configuradas ou não existem.

**Solução:**
1. Crie as imagens BMP:
   - `WizardImageFile`: 164x314 pixels (lateral esquerda)
   - `WizardSmallImageFile`: 55x55 pixels (topo)
2. No `setup.iss`, descomente as linhas:
   ```iss
   WizardImageFile=Logo_Creator_Hub.bmp
   WizardSmallImageFile=Logo_Creator_Hub.bmp
   ```
3. Se não tiver as imagens, deixe comentado (instalador padrão)

---

## ✅ Checklist Final

Antes de distribuir o instalador, verifique:

- [ ] GUID único foi gerado e configurado
- [ ] Executável foi gerado (`dist\CreatorHub.exe`)
- [ ] Ícone .ico existe e está configurado
- [ ] Script compila sem erros
- [ ] Instalador foi gerado (`installer\CreatorHub-Setup.exe`)
- [ ] Testou a instalação em uma máquina limpa
- [ ] Ícone aparece no Menu Iniciar
- [ ] Aplicativo abre corretamente após instalação

---

## 📞 Próximos Passos

1. **Teste o instalador** em uma máquina diferente
2. **Distribua** via download no seu site
3. **Colete feedback** dos usuários
4. **Atualize** conforme necessário

---

**Boa sorte! 🚀**


