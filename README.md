# Studio F7 — site do estúdio criativo

Site de um estúdio de produção de vídeo e motion design, com um painel onde o próprio cliente troca os trabalhos do portfólio, as marcas atendidas e a foto do "Quem somos", sem precisar de programador.

**[Ver o portfólio do estúdio](https://kenzokishi.github.io/studio-f7-site/)** · página estática publicada pela branch `gh-pages`. O painel com Supabase deste código precisa das chaves do projeto do cliente, por isso não tem demo pública.

<img src="docs/desktop.jpg" alt="Primeira dobra do site do Studio F7" width="100%">

<p align="center"><img src="docs/mobile.jpg" alt="Site do Studio F7 no celular" width="300"></p>

## O que tem

- **Site público**: hero, serviços, fluxo de trabalho, portfólio com filtro por categoria (vídeos e imagens), marcas atendidas, FAQ e botão flutuante de WhatsApp.
- **Painel do cliente** (`/painel`): cadastro e remoção de trabalhos e marcas com upload direto para o Supabase Storage, além da troca da foto da seção "Quem somos".
- **Segurança**: o painel só abre com login no Supabase Auth. Leitura pública e escrita só para usuário autenticado, garantidas por políticas de RLS no banco (`supabase/migrations`).

## Stack

Vite, React 18, TypeScript, Tailwind CSS, shadcn/ui e Supabase (Postgres, Storage e Auth). Deploy na Vercel.

## Rodar localmente

```bash
cp .env.example .env   # preencha com o seu projeto do Supabase
npm install
npm run dev
```

Para entrar no painel, crie um usuário em Authentication > Users no Supabase e faça login em `/painel/login`.
