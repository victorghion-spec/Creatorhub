# 📱 Guia: Publicar CreatorHub na Google Play Store

## ⚠️ IMPORTANTE: Entendendo o Projeto Atual

O **CreatorHub** atual é um projeto **Next.js + Electron** para **Windows Desktop**. Para publicar na **Google Play Store**, você precisa criar uma versão **Android** do aplicativo.

## 🎯 Opções para Criar App Android

### **Opção 1: React Native (Recomendado)**
Reutiliza a maior parte do código React/TypeScript.

**Vantagens:**
- ✅ Reutiliza componentes React
- ✅ Compartilha lógica de negócio
- ✅ Uma base de código para iOS e Android

**Passos:**
1. Criar novo projeto React Native:
   ```bash
   npx react-native init CreatorHubMobile
   ```

2. Migrar componentes do `components/` para React Native
3. Adaptar navegação (React Navigation)
4. Configurar build Android

### **Opção 2: Capacitor (Híbrido)**
Converte o app Next.js em app mobile.

**Vantagens:**
- ✅ Reutiliza 100% do código web
- ✅ Mais rápido de implementar
- ✅ Mantém Next.js

**Passos:**
1. Instalar Capacitor:
   ```bash
   npm install @capacitor/core @capacitor/cli
   npm install @capacitor/android
   npx cap init
   npx cap add android
   ```

2. Build do Next.js:
   ```bash
   npm run build
   ```

3. Sincronizar com Android:
   ```bash
   npx cap sync
   ```

4. Abrir no Android Studio:
   ```bash
   npx cap open android
   ```

### **Opção 3: Flutter (Nativo)**
Reescrever em Flutter (mais trabalho, mas melhor performance).

## 📋 Passo a Passo: Capacitor (Mais Rápido)

### **1. Instalar Dependências**

```bash
cd C:\CreatorHub
npm install @capacitor/core @capacitor/cli @capacitor/android
```

### **2. Inicializar Capacitor**

```bash
npx cap init
```

**Perguntas:**
- App name: `CreatorHub`
- App ID: `com.creatorhub.app` (já está no package.json)
- Web dir: `.next` (ou `out` se usar export)

### **3. Adicionar Plataforma Android**

```bash
npx cap add android
```

### **4. Configurar Next.js para Export Estático**

Edite `next.config.js`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Gera arquivos estáticos
  images: {
    unoptimized: true, // Necessário para export estático
  },
}

module.exports = nextConfig
```

### **5. Build e Sincronizar**

```bash
# Build do Next.js
npm run build

# Sincronizar com Android
npx cap sync
```

### **6. Abrir no Android Studio**

```bash
npx cap open android
```

### **7. Configurar App no Android Studio**

1. **Abrir `android/app/build.gradle`**
   - Definir `applicationId`: `com.creatorhub.app`
   - Definir `versionCode` e `versionName`

2. **Configurar Permissões** (`android/app/src/main/AndroidManifest.xml`):
   ```xml
   <uses-permission android:name="android.permission.INTERNET" />
   <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
   ```

3. **Gerar Keystore** (para assinar o app):
   ```bash
   keytool -genkey -v -keystore creatorhub-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias creatorhub
   ```

### **8. Build APK/AAB para Google Play**

No Android Studio:
1. **Build > Generate Signed Bundle / APK**
2. Escolher **Android App Bundle (.aab)** (recomendado)
3. Selecionar keystore
4. Gerar o arquivo `.aab`

## 🚀 Publicar na Google Play Console

### **1. Acessar Play Console**
- Acesse: https://play.google.com/console
- Faça login com sua conta

### **2. Criar Novo App**
1. Clique em **"Criar app"**
2. Preencha:
   - **Nome do app**: CreatorHub
   - **Idioma padrão**: Português (Brasil)
   - **Tipo de app**: App
   - **Gratuito ou pago**: Escolha conforme seu modelo

### **3. Configurar Detalhes do App**
- **Package name**: `com.creatorhub.app` (deve corresponder ao `applicationId`)
- **Categoria**: Entretenimento / Vídeo
- **Classificação de conteúdo**: Preencher questionário

### **4. Fazer Upload do AAB**
1. Vá em **"Produção"** > **"Criar nova versão"**
2. Faça upload do arquivo `.aab` gerado
3. Preencha **Notas da versão**

### **5. Configurar Store Listing**
- **Ícone**: 512x512 px (PNG)
- **Imagens**: Screenshots (mínimo 2)
- **Descrição**: Texto promocional
- **Categoria e tags**

### **6. Política de Privacidade**
- Você precisa de uma URL com política de privacidade
- Criar página em `/privacy` e hospedar

### **7. Revisar e Publicar**
- Revisar todas as informações
- Enviar para revisão
- Aguardar aprovação (1-3 dias)

## 📝 Checklist Antes de Publicar

- [ ] App testado em dispositivos Android reais
- [ ] Ícone do app (512x512 px)
- [ ] Screenshots (mínimo 2, máximo 8)
- [ ] Descrição do app
- [ ] Política de privacidade (URL)
- [ ] AAB assinado e gerado
- [ ] Package name configurado corretamente
- [ ] Permissões configuradas
- [ ] Testes de funcionalidades principais

## 🔑 Informações Importantes

### **Package Name**
- **Atual no projeto**: `com.creatorhub.app`
- **Deve ser único** na Google Play Store
- **Não pode ser alterado** após publicação

### **Version Code**
- Número inteiro que aumenta a cada versão
- Exemplo: 1, 2, 3, 4...

### **Version Name**
- Versão visível ao usuário
- Exemplo: "1.0.0", "1.0.1", "2.0.0"

## 🆘 Problemas Comuns

### **Erro: Package name já existe**
- Escolha outro package name único
- Exemplo: `com.creatorhub.app.v2` ou `com.seunome.creatorhub`

### **Erro: Keystore não encontrado**
- Certifique-se de ter gerado o keystore
- Guarde o arquivo `.jks` e a senha em local seguro

### **App não carrega conteúdo**
- Verificar permissões de Internet no AndroidManifest.xml
- Verificar CORS no backend (se houver)

## 📚 Recursos Úteis

- [Documentação Capacitor](https://capacitorjs.com/docs)
- [Google Play Console](https://play.google.com/console)
- [Guia de Publicação Android](https://developer.android.com/distribute/googleplay/start)
- [React Native Docs](https://reactnative.dev/docs/getting-started)

## 🎯 Próximos Passos Recomendados

1. **Decidir a abordagem** (Capacitor, React Native, ou Flutter)
2. **Configurar ambiente Android** (Android Studio, JDK)
3. **Testar localmente** antes de publicar
4. **Preparar assets** (ícones, screenshots)
5. **Configurar backend** para API mobile
6. **Implementar autenticação** mobile-friendly
7. **Testar em dispositivos reais**

---

**Nota**: Este guia fornece uma visão geral. Cada projeto tem necessidades específicas. Recomendo começar com **Capacitor** se quiser reutilizar o máximo do código atual.

