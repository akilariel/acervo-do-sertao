# Acervo do Sertão

Biblioteca digital de literatura nordestina e obras de domínio público.

## Integrantes

| Integrante         | Responsabilidades |
|--------------------|-------------------|
| Ákila Ariel        | Home, listagem de livros, detalhe, novo e editar livro, CSS |
| Júlia Rodrigues    | Autores, Épocas, Coleções, Favoritos, CSS |
| Nathan Lima        | Login, cadastro, esqueci senha, CRUD de Categorias, estado global |

## Stack
Next.js 14 (App Router) · CSS · Back4App (Parse) · TanStack Query · Zustand

## Funcionalidades
- Login, logout, cadastro e recuperação de senha
- CRUD completo de Livro e Categoria
- Exibição de Autores, Épocas e Coleções
- Sistema de favoritos com estado global

## Como rodar

```bash
cp .env.example .env.local
# preencha com as chaves do Back4App
npm install
npm run dev
```

## Back4App
Crie as classes:
- `Livro` (titulo, autor, categoria, link, capa, descricao)
- `Categoria` (nome)
- `Autor` (nome, nacionalidade, nascimento, bio)
- `Epoca` (nome, periodo, descricao)
- `Colecao` (nome, descricao)

Em Class Level Permissions: leitura pública e escrita para usuários autenticados.
