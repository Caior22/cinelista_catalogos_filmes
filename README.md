# 🎬 CineLista

Mini catálogo de filmes e séries feito para a prova prática de **Web III** (FAETERJ Barra Mansa).

## Integrantes

| Nome | GitHub |
|---|---|
| _seu nome_ | _seu usuário_ |

## Funcionalidades

- Listar todos os títulos, com estatísticas da coleção (total, filmes, séries, assistidos e nota média)
- Cadastrar título: nome, tipo (filme ou série), gênero, ano e nota de 0 a 10
- Editar título
- Excluir título, com janela de confirmação
- Marcar ou desmarcar como assistido
- Filtrar por tipo (Todos, Filmes, Séries) e buscar pelo nome; o filtro e a busca ficam na URL (ex.: `/?tipo=filme&busca=duna`)
- Validação no servidor, com a mensagem de erro embaixo de cada campo

## Tecnologias

- Next.js (App Router) em **JavaScript puro**
- React Server Components, Server Actions e `useActionState`
- **CSS puro** (`app/globals.css`), sem Tailwind, Bootstrap ou biblioteca de componentes
- **NeonDB** (PostgreSQL) com `@neondatabase/serverless` e SQL escrito à mão (sem ORM)
- Git e GitHub

## Como rodar

Requisitos: Node.js 20.9 ou superior, uma conta gratuita no [Neon](https://neon.tech) e Git.

### 1. Instalar as dependências

```bash
npm install
```

### 2. Criar o banco no Neon

1. No Neon, crie um projeto (ou um banco novo dentro de um projeto que você já tenha).
2. Abra o **SQL Editor**, selecione o banco, cole o conteúdo de `db/schema.sql` e clique em **Run**.
3. (Opcional) Rode também `db/exemplos.sql` para a lista começar com 12 títulos.
4. Clique em **Connect** e copie a connection string (começa com `postgresql://`).

### 3. Configurar a conexão

Copie o `.env.example` para `.env.local` e cole a connection string:

```bash
cp .env.example .env.local
```

```env
DATABASE_URL="postgresql://..."
```

O `.env.local` está no `.gitignore`, então a senha do banco nunca vai para o GitHub.

### 4. Rodar

```bash
npm run dev
```

Abra http://localhost:3000.

Outros comandos: `npm run build` e `npm start`.

## Rotas

| Rota | O que faz |
|---|---|
| `/` | Lista, estatísticas, filtro por tipo e busca (Server Component) |
| `/titulos/novo` | Cadastrar título |
| `/titulos/:id/editar` | Editar título (rota dinâmica) |
| qualquer outra | Tela 404 personalizada |

## Banco de dados

Tabela `titulos` (`db/schema.sql`):

| Coluna | Tipo | Regra |
|---|---|---|
| `id` | SERIAL | chave primária |
| `nome` | VARCHAR(150) | obrigatório |
| `tipo` | VARCHAR(10) | obrigatório, `filme` ou `serie` |
| `genero` | VARCHAR(60) | obrigatório |
| `ano` | INTEGER | obrigatório |
| `nota` | NUMERIC(3,1) | opcional, de 0 a 10 |
| `assistido` | BOOLEAN | padrão `false` |
| `criado_em` | TIMESTAMP | padrão `now()` |

## Validação (servidor, em `lib/validacao.js`)

- Nome e gênero são obrigatórios (nome com até 150 caracteres)
- Tipo precisa ser filme ou série
- Ano entre 1888 e o ano atual + 5
- Nota opcional, entre 0 e 10 (aceita vírgula, ex.: `8,5`)

## Segurança

- Todos os valores vão para o SQL como **parâmetros** (template do `neon`), o que evita SQL injection.
- A connection string fica só no `.env.local`.

## Estrutura

```
cinelista/
├── app/
│   ├── page.js                  # lista, estatísticas, filtro e busca
│   ├── layout.js                # layout com topo e rodapé
│   ├── globals.css              # todo o CSS do projeto
│   ├── actions.js               # Server Actions: criar, editar, excluir, assistido
│   ├── error.js                 # tela de erro inesperado
│   ├── not-found.js             # tela 404
│   └── titulos/
│       ├── novo/page.js         # /titulos/novo
│       └── [id]/editar/page.js  # /titulos/:id/editar
├── components/
│   ├── IngressoTitulo.js        # cada título, no visual de ingresso de cinema
│   ├── FormTitulo.js            # formulário de cadastro/edição (Client Component)
│   ├── ConfirmarExclusao.js     # botão excluir + <dialog> de confirmação (Client Component)
│   └── Icones.js                # ícones SVG
├── lib/
│   ├── db.js                    # conexão com o NeonDB
│   ├── generos.js               # lista de gêneros e tipos
│   └── validacao.js             # validação do formulário
├── db/
│   ├── schema.sql               # criação da tabela
│   └── exemplos.sql             # (opcional) 12 títulos de exemplo
├── .env.example
└── README.md
```
