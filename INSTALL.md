# Guia de Instalação - Cione

## Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

## Passos para Instalação

1. **Instale as dependências:**
```bash
npm install
```

2. **Execute o servidor de desenvolvimento:**
```bash
npm run dev
```

3. **Acesse a aplicação:**
Abra [http://localhost:3000](http://localhost:3000) no seu navegador

## Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a build de produção
- `npm start` - Inicia o servidor de produção
- `npm run lint` - Executa o linter

## Estrutura do Projeto

```
CreatorHub/
├── app/                    # Páginas Next.js (App Router)
│   ├── browse/            # Página principal (catálogo)
│   ├── profile/           # Perfil do usuário
│   ├── settings/          # Configurações
│   ├── requests/          # Solicitar conteúdo
│   └── watch/             # Player de vídeo
├── components/            # Componentes React
├── store/                 # Estado global (Zustand)
├── types/                 # Tipos TypeScript
└── public/                # Arquivos estáticos
```

## Funcionalidades Implementadas

✅ Landing page com design moderno
✅ Sistema de autenticação (login/registro)
✅ Interface principal similar à Netflix
✅ Sistema de planos (R$ 10,00/mês)
✅ Período de teste de 30 dias
✅ Seção de jogos com chaves
✅ Download offline (interface)
✅ Múltiplos idiomas (12+ idiomas)
✅ Solicitação de conteúdo
✅ Player de vídeo completo
✅ Perfil e configurações

## Próximos Passos para Produção

1. **Backend API:**
   - Criar API REST ou GraphQL
   - Implementar autenticação real (JWT, OAuth)
   - Banco de dados (PostgreSQL, MongoDB)

2. **Pagamentos:**
   - Integrar gateway de pagamento (Stripe, Mercado Pago)
   - Sistema de assinaturas recorrentes

3. **Vídeos:**
   - CDN para streaming (Cloudflare, AWS CloudFront)
   - Sistema de transcodificação
   - DRM para proteção de conteúdo

4. **Downloads:**
   - Backend para gerenciar downloads
   - Armazenamento de arquivos offline

5. **Busca:**
   - Implementar busca avançada
   - Filtros e ordenação

6. **Recomendações:**
   - Sistema de recomendação baseado em ML
   - Histórico de visualização

## Notas Importantes

- A autenticação atual é simulada (mock). Em produção, você precisa integrar com um backend real.
- Os vídeos estão usando URLs de exemplo. Você precisa configurar seu próprio CDN.
- As chaves de jogos são geradas aleatoriamente. Em produção, você precisa de um sistema real de gerenciamento de chaves.
- Os downloads são apenas a interface. Você precisa implementar o backend para gerenciar os arquivos.

## Suporte

Para dúvidas ou problemas, consulte a documentação do Next.js: https://nextjs.org/docs


