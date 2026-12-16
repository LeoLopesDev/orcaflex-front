# orca-pro-front

Front reestruturado em camadas, alinhado aos endpoints reais do backend
`orca-pro`. Projeto Vite completo e zerado.

## Como rodar

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Copie o `.env.example` para `.env` e ajuste a URL da API se necessário
   (por padrão aponta para `http://localhost:8081/api`, batendo com a porta
   configurada no backend):

   ```bash
   cp .env.example .env
   ```

3. Rode:

   ```bash
   npm run dev
   ```


## Estrutura

```
src/
  api/          # cliente axios único + mapa de endpoints (nada mais conhece URL)
  dto/          # funções que espelham os Request/Response do backend
  services/     # uma função por chamada de API, já usando os DTOs
  hooks/        # estado de tela (loading/erro/dados) por cima dos services
  context/      # AuthContext (sessão, token, login/logout)
  routes/       # ProtectedRoute (redireciona pra /login se não autenticado)
  components/   # AppShell (sidebar/topbar) e StatusBadge, reutilizados
  pages/        # uma tela por arquivo, só orquestra hooks + components
```

**Regra de dependência:** `pages` → `hooks` → `services` → `api`. Uma
página nunca importa `httpClient` ou monta uma URL diretamente; sempre passa
pela camada de baixo. Isso é o que torna trivial, por exemplo, trocar axios
por fetch nativo no futuro — só `api/httpClient.js` mudaria.

## Rotas

| Caminho | Tela | Autenticado? |
|---|---|---|
| `/login`, `/cadastro` | Login / Cadastro | não |
| `/dashboard` | Dashboard | sim |
| `/clientes` | Clientes | sim |
| `/servicos` | Serviços | sim |
| `/empresa` | Dados da empresa | sim |
| `/orcamentos` | Lista de orçamentos | sim |
| `/orcamentos/novo` | Criar orçamento | sim |
| `/orcamentos/:id` | Detalhe do orçamento | sim |
| `/orcamentos/:id/editar` | Editar orçamento | sim |
| `/orcamento/:token` | Página pública (cliente final) | **não** |

O caminho público `/orcamento/:token` bate com o `public-url-base` já
configurado no `application.yml` do backend
(`http://localhost:5173/orcamento`).

## Tema visual

Paleta e fontes ficam em **um só lugar**: o bloco `@theme` de `src/index.css`.
Os componentes usam nomes semânticos, nunca hex:

| Token | Uso | Hex |
|---|---|---|
| `bg-ink` | fundo da página | `#080B16` |
| `bg-surface` / `bg-surface-2` | cards, sidebar / elementos elevados | `#0E1428` / `#161E3D` |
| `bg-brand` / `hover:bg-brand-hover` | botões primários | `#2E5CE8` / `#2548C2` |
| `text-brand-soft` | links, ícones, item ativo | `#5B8CFF` |
| `text-fg` / `text-fg-muted` / `text-fg-subtle` | texto principal / secundário / legendas | `#F3F5FB` / `#B7BFD6` / `#8992A9` |

Fontes: Space Grotesk (títulos, `font-display`), Inter (corpo), JetBrains Mono (`font-mono`).
Para trocar a identidade visual, edite só os valores em `@theme`.

## O que ficou simplificado

- **Upload de logotipo**: não há campo de upload de arquivo ainda (o backend
  só aceita uma URL já hospedada — ver `EmpresaController.atualizarLogotipo`).
- **Recuperação de senha**: não implementada no front porque o endpoint
  correspondente foi removido do backend nesta primeira versão.
- **Paginação**: as listagens (clientes, serviços, orçamentos) carregam tudo
  de uma vez, sem paginação — adequado ao volume esperado do MVP.
