# 📱 Guia Completo: GitHub + Google Play Store

## 🚀 PASSO 1: Fazer Upload para o GitHub

### 1.1 Criar Repositório no GitHub
1. Acesse https://github.com/new
2. Nome do repositório: `creatorhub` (ou o nome que preferir)
3. Descrição: `Plataforma de streaming com suporte a Next.js e Electron`
4. Selecione **Public** (para mais visibilidade) ou **Private**
5. **Não** inicialize com README (você já tem!)
6. Clique em **Create repository**

### 1.2 Conectar Repositório Local ao GitHub
Após criar o repositório, o GitHub mostrará os comandos. No seu PowerShell:

```powershell
cd C:\CreatorHub

# Adicionar remote (substitua SEU_USUARIO pelo seu usuário do GitHub)
git remote add origin https://github.com/SEU_USUARIO/creatorhub.git

# Renomear branch para main (se necessário)
git branch -M main

# Fazer upload
git push -u origin main
```

**Exemplo completo:**
```powershell
git remote add origin https://github.com/victor-ghion/creatorhub.git
git branch -M main
git push -u origin main
```

### 1.3 Autenticação GitHub
Se pedir autenticação:
- Use **GitHub CLI** (recomendado):
  ```powershell
  gh auth login
  ```
- Ou crie um **Personal Access Token**:
  1. GitHub Settings → Developer settings → Personal access tokens
  2. Gere um token com permissões `repo` e `workflow`
  3. Use como senha no prompt

---

## 📦 PASSO 2: Preparar para Google Play Store

### 2.1 Converter Next.js para React Native (Opção A - Recomendada)
Seu projeto atual é web. Para Play Store, precisa ser aplicativo móvel:

**Instalação:**
```bash
npx create-expo-app creatorhub-mobile
cd creatorhub-mobile
```

**Copiar lógica do seu projeto:**
- Autenticação (store/authStore.ts) → Expo
- Componentes → React Native Components
- Estilos Tailwind → StyleSheet ou Nativewind

### 2.2 Usar Electron para Compilar para Android (Opção B)
```powershell
# Seu projeto já tem Electron configurado
npm run electron-build

# Isso gera: dist-electron/
```

### 2.3 Passos para Google Play Store (Play Console)

#### Requisitos:
1. ✅ Conta Google (você já tem!)
2. ✅ Pagar taxa única: **$25 USD** (Google Play Developer Account)
3. ✅ Arquivo APK ou AAB (Android App Bundle) assinado

#### Gerar Chave de Assinatura:

```bash
# Instalar Java (necessário)
# Download: https://www.oracle.com/java/technologies/downloads/

# Gerar keystore
keytool -genkey -v -keystore creatorhub.keystore -keyalg RSA -keysize 2048 -validity 10000 -alias creatorhub

# Quando pedir:
# - Primeiro/Último Nome: CreatorHub
# - Unidade Organizacional: Desenvolvimento
# - Organização: CreatorHub
# - Cidade: (sua cidade)
# - Estado: (seu estado)
# - País: BR
# - Senha: (crie uma forte!)
```

**Guardar o arquivo `creatorhub.keystore` com segurança!**

#### Compilar APK Assinado:

```bash
# Instalar dependências Android
npm install -g eas-cli

# Se usar Expo:
eas build --platform android --type apk

# Se usar React Native CLI:
cd android
./gradlew assembleRelease
cd ..
```

O arquivo ficará em: `android/app/build/outputs/apk/release/app-release.apk`

---

## 🔐 PASSO 3: Enviando para Google Play Store

### 3.1 Criar Aplicativo no Play Console
1. Acesse https://play.google.com/console
2. Faça login com sua conta Google
3. Clique em **Criar aplicativo**
4. Dados:
   - **Nome do aplicativo**: CreatorHub
   - **Descrição curta**: Plataforma de streaming de filmes e séries
   - **Categoria**: Entretenimento
   - **Classificação indicativa**: 12+

### 3.2 Preencher Informações do Aplicativo
1. **Descrição completa** (máx 4000 caracteres):
   ```
   CreatorHub é uma plataforma de streaming moderna com:
   - Catálogo de filmes e séries
   - Planos de assinatura acessíveis
   - Sistema de download offline
   - Suporte a 12+ idiomas
   - Período de teste grátis de 30 dias
   ```

2. **Screenshots** (máx 8):
   - Tirar prints da interface
   - Resolução recomendada: 1080x1920px

3. **Ícone do app**:
   - Arquivo: `Logo_Creator_Hub.ico` (você tem!)
   - Tamanho: 512x512px
   - Sem cantos arredondados (será feito pelo Play Store)

4. **Imagem de destaque**:
   - Tamanho: 1024x500px
   - PNG ou JPEG

### 3.3 Upload do APK/AAB
1. Vá em **Versão de testes** → **Testes internos**
2. Clique em **Criar versão**
3. Faça upload do arquivo `.apk` ou `.aab`
4. Adicione notas da versão
5. Revise e salve

### 3.4 Cadastro de Conta do Google Play
1. Forneça informações de contato
2. Confirme país e categoria
3. Pague a taxa de $25 (cartão de crédito)

### 3.5 Enviar para Revisão
1. Vá em **Produção**
2. Clique em **Criar versão**
3. Faça upload do APK final
4. Preencha todos os dados obrigatórios
5. Clique em **Enviar para revisão**

**Tempo de revisão: 24-48 horas**

---

## 📋 Checklist Final

- [ ] Repositório criado no GitHub
- [ ] Código feito push para main
- [ ] Aplicativo preparado para mobile (React Native/Expo)
- [ ] APK/AAB gerado e assinado
- [ ] Conta Google Play Developer criada ($25 pagos)
- [ ] Informações do app preenchidas
- [ ] Screenshots e ícones adicionados
- [ ] Versão enviada para testes internos
- [ ] Versão final enviada para revisão

---

## 🆘 Troubleshooting

### Erro: "Could not authenticate with GitHub"
**Solução:**
```powershell
git credential-manager-core erase https://github.com
# Depois tente push novamente
```

### Erro: "App não aparece na Play Store"
- Esperar 24-48h pela revisão
- Verificar se atende aos requisitos de conteúdo
- Confirmar que a versão foi aprovada em **Testes internos** primeiro

### Erro: "APK assinatura inválida"
```bash
# Refazer assinatura
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 ^
  -keystore creatorhub.keystore app-release.apk creatorhub
```

---

## 📚 Links Úteis

- GitHub: https://github.com
- Google Play Console: https://play.google.com/console
- React Native Docs: https://reactnative.dev
- Expo Docs: https://docs.expo.dev
- Android Studio: https://developer.android.com/studio

---

**Criado em:** 15 de novembro de 2025
**Email:** victor.ghion2@gmail.com
