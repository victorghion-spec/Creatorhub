# 🔧 Adaptando CreatorHub para Mobile (React Native)

## Por que React Native e não Electron?

| Aspecto | Electron | React Native |
|--------|----------|--------------|
| **Plataforma** | Desktop | Mobile + Web + Desktop |
| **Play Store** | ❌ Não | ✅ Sim |
| **Tamanho** | 150+ MB | 30-50 MB |
| **Performance** | Boa | Excelente |
| **Comunidade** | Grande | Muito Grande |

**Para Google Play Store, você PRECISA usar React Native ou Flutter!**

---

## 📱 Opção 1: Expo (Mais Fácil)

### Instalação:

```bash
# Instalar Node.js (se não tiver): https://nodejs.org/

# Instalar Expo CLI
npm install -g expo-cli

# Criar projeto novo
expo init creatorhub-mobile
cd creatorhub-mobile

# Escolha: "blank"
```

### Estrutura do Projeto:

```
creatorhub-mobile/
├── App.js                 # Componente principal
├── app.json              # Configurações do app
├── package.json
├── assets/               # Imagens, ícones
├── screens/              # Telas do app
├── components/           # Componentes reutilizáveis
├── navigation/           # Navegação
├── store/               # Estado (Zustand)
├── constants/           # Constantes, cores, temas
└── utils/               # Funções utilitárias
```

### Instalação das Dependências Necessárias:

```bash
npm install @react-navigation/native @react-navigation/stack
npm install react-native-screens react-native-safe-area-context
npm install zustand axios
npm install expo-secure-store  # Para armazenar tokens com segurança
npm install react-native-video  # Mais eficiente que react-player
npm install react-hook-form zod
npm install react-native-gesture-handler
```

---

## 🔄 Mapeamento: Seu Projeto Web → Mobile

### Autenticação
**Arquivo Web:** `store/authStore.ts`
**Adaptação Mobile:**
```javascript
// store/authStore.js (React Native)
import create from 'zustand';
import * as SecureStore from 'expo-secure-store';

const useAuthStore = create((set) => ({
  user: null,
  token: null,
  
  login: async (email, password) => {
    const response = await fetch('SEU_BACKEND/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    
    // Guardar token com segurança
    await SecureStore.setItemAsync('token', data.token);
    set({ user: data.user, token: data.token });
  },
  
  logout: async () => {
    await SecureStore.deleteItemAsync('token');
    set({ user: null, token: null });
  },
}));
```

### Componentes
**Exemplo: Navbar.tsx → Navigation**
```javascript
// navigation/MainNavigator.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Telas
import BrowseScreen from '../screens/BrowseScreen';
import WatchScreen from '../screens/WatchScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

export default function MainNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Browse" component={BrowseScreen} />
      <Tab.Screen name="Watch" component={WatchScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
```

### Estilos (Tailwind → NativeWind ou StyleSheet)

**Opção A: NativeWind (Recomendado - similar a Tailwind)**
```bash
npm install nativewind tailwindcss
```

**Opção B: StyleSheet Nativo**
```javascript
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141414',
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF4500',
    marginVertical: 16,
  },
});
```

### Player de Vídeo
**Web:** `react-player`
**Mobile:** `react-native-video`

```javascript
import Video from 'react-native-video';

export default function VideoScreen() {
  return (
    <Video
      source={{ uri: 'https://seu-video.mp4' }}
      style={{ width: '100%', height: 300 }}
      controls={true}
      resizeMode="contain"
    />
  );
}
```

---

## 🚀 Build para Google Play Store

### Passo 1: Configurar `app.json`

```json
{
  "expo": {
    "name": "CreatorHub",
    "slug": "creatorhub",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#141414"
    },
    "updates": {
      "fallbackToCacheTimeout": 0
    },
    "assetBundlePatterns": ["**/*"],
    "ios": {
      "supportsTabletMode": true,
      "bundleIdentifier": "com.creatorhub.app"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#141414"
      },
      "package": "com.creatorhub.app",
      "versionCode": 1
    },
    "web": {
      "favicon": "./assets/favicon.png"
    }
  }
}
```

### Passo 2: Build APK

```bash
# Login no Expo
expo login

# Build para Android
expo build:android -t apk

# Ou APK + AAB (recomendado para Play Store)
expo build:android -t app-bundle
```

**O arquivo será gerado em:** `~/expo-project/`

### Passo 3: Upload para Play Console

1. Abra https://play.google.com/console
2. Selecione seu aplicativo
3. **Testes internos** → **Criar versão** → Upload do `.apk`
4. Após testar, vá em **Produção** → Upload do `.aab`
5. Preencha informações de privacidade e conteúdo
6. Envie para revisão

---

## 📋 Arquivo `app.json` Completo

```json
{
  "expo": {
    "name": "CreatorHub",
    "slug": "creatorhub",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "dark",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#141414"
    },
    "assetBundlePatterns": ["**/*"],
    "ios": {
      "supportsTabletMode": true,
      "bundleIdentifier": "com.creatorhub.app"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#141414"
      },
      "package": "com.creatorhub.app",
      "versionCode": 1,
      "permissions": [
        "INTERNET",
        "READ_EXTERNAL_STORAGE",
        "WRITE_EXTERNAL_STORAGE"
      ]
    },
    "web": {
      "favicon": "./assets/favicon.png"
    },
    "description": "Plataforma de streaming com filmes, séries e jogos",
    "plugins": [
      [
        "expo-secure-store",
        {
          "faceIDPermission": "Allow $(PRODUCT_NAME) to access your Face ID"
        }
      ]
    ]
  }
}
```

---

## 🎯 Próximas Etapas

1. ✅ Criar novo projeto com `expo init`
2. ✅ Copiar lógica do seu projeto web
3. ✅ Adaptar componentes para React Native
4. ✅ Conectar ao seu backend (API)
5. ✅ Testar no Android emulador ou celular
6. ✅ Gerar APK/AAB
7. ✅ Fazer upload para Play Store

---

## 🆘 Erros Comuns

**Erro:** "Metro bundler failed"
```bash
# Limpar cache
npm start -- --reset-cache
```

**Erro:** "EAS_BUILD_ID not found"
```bash
# Fazer login
expo login
expo build:android -t apk
```

**Erro:** "Build cancelled - Android build cancelled by user"
```bash
# Tentar novamente
expo build:android -t apk --clear-cache
```

---

**Dúvidas? Veja a documentação oficial:**
- Expo: https://docs.expo.dev
- React Native: https://reactnative.dev
- EAS Build: https://docs.expo.dev/build/setup
