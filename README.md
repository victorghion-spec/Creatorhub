# Cione - Plataforma de Streaming

Uma plataforma de streaming moderna similar à Netflix, com filmes, séries e jogos.

## 🚀 Funcionalidades

- ✅ **Autenticação completa** - Login e registro com validação
- ✅ **Interface moderna** - Design inspirado na Netflix com identidade própria
- ✅ **Sistema de planos** - Assinatura de R$ 10,00/mês
- ✅ **Período de teste** - 30 dias grátis para novos usuários
- ✅ **Catálogo de conteúdo** - Filmes e séries organizados por categorias
- ✅ **Seção de jogos** - Jogos com geração de chaves de ativação para PC
- ✅ **Download offline** - Baixe filmes e séries para assistir sem internet
- ✅ **Múltiplos idiomas** - Suporte a 12+ idiomas para interface, áudio e legendas
- ✅ **Solicitação de conteúdo** - Usuários podem solicitar filmes e séries
- ✅ **Player de vídeo** - Player completo com controles e configurações
- ✅ **Perfil e configurações** - Gerenciamento completo de conta

## 🛠️ Tecnologias

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização moderna
- **Framer Motion** - Animações suaves
- **Zustand** - Gerenciamento de estado
- **React Hook Form** - Formulários
- **Zod** - Validação de schemas
- **React Player** - Player de vídeo

## 📦 Instalação

1. Instale as dependências:
```bash
npm install
```

2. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

3. Acesse [http://localhost:3000](http://localhost:3000)

## 🎨 Características de Design

- **Cores principais**: Laranja (#FF4500) e preto (#141414)
- **Tipografia**: Inter
- **Layout responsivo** para todos os dispositivos
- **Animações suaves** e transições
- **Interface intuitiva** similar à Netflix

## 📱 Páginas

- `/` - Landing page com informações e login
- `/browse` - Página principal após login (catálogo)
- `/watch/[type]/[id]` - Player de vídeo
- `/profile` - Perfil do usuário
- `/settings` - Configurações da conta
- `/requests` - Solicitar novo conteúdo

## 🔐 Autenticação

O sistema de autenticação está implementado com Zustand e cookies. Em produção, você deve integrar com um backend real.

## 🎮 Jogos

A seção de jogos permite que usuários obtenham chaves de ativação para jogos. As chaves são geradas automaticamente.

## 📥 Download Offline

A funcionalidade de download está implementada na interface. Em produção, você precisará implementar o backend para gerenciar os downloads.

## 🌍 Idiomas Suportados

- Português (Brasil)
- English (US)
- Español
- Français
- Deutsch
- Italiano
- 日本語
- 한국어
- 中文
- Русский
- العربية
- हिन्दी

## 📝 Próximos Passos

Para produção, você precisará:

1. Integrar com backend real (API)
2. Implementar sistema de pagamento
3. Adicionar banco de dados
4. Implementar CDN para vídeos
5. Adicionar sistema de recomendações
6. Implementar busca avançada
7. Adicionar sistema de avaliações

## 📄 Licença

Este projeto é privado e proprietário.


