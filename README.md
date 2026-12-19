# TideCode — site institucional

Site da TideCode Tech Solutions (www.tidecode.com.br). Next.js 16 + Postgres (Drizzle).

## Rodar localmente

```bash
cp .env.example .env   # cole a URL real do Neon em DATABASE_URL
npm install
npm run db:push        # cria a tabela "leads"
npm run dev
```

> **Onde pegar a URL do Neon:** painel do Neon → seu projeto → **Connect** → copie a *connection string*
> (ou, com a Vercel CLI: `vercel link` e depois `vercel env pull .env`).
> Se o `db:push` parar em "Pulling schema..." sem mensagem, a URL do `.env` está errada.

## Onde editar

| O quê | Arquivo |
|---|---|
| Nome, e-mail, telefone, URL, link do Google Business, cores | `src/lib/site.ts` |
| Textos e seções do site | `src/app/site-client.tsx` |
| Estilos e paleta (`--lime` = ciano da marca, `--mint` = verde) | `src/app/globals.css` |
| Favicon / ícone Apple | `src/app/favicon.ico`, `src/app/icon.svg`, `src/app/apple-icon.png` |
| Imagem de compartilhamento | `src/app/opengraph-image.tsx` |
| Kit de marca (logo original, símbolo SVG, PNGs) | `public/brand/` |

## Deploy (Vercel + Registro.br)

1. Suba o projeto para um repositório no GitHub e importe na Vercel.
2. Em **Settings → Environment Variables**, cadastre as variáveis do `.env.example`.
3. Crie o banco (Neon/Supabase/Vercel Postgres), coloque a `DATABASE_URL` e rode `npm run db:push` uma vez.
4. Em **Settings → Domains**, adicione `www.tidecode.com.br` (principal) e `tidecode.com.br` (redireciona para o www).
5. No Registro.br → **DNS** do domínio (modo "editar zona"):
   - `A` em `tidecode.com.br` → `76.76.21.21`
   - `CNAME` em `www` → `cname.vercel-dns.com`
   (confira os valores exatos que a Vercel mostrar na tela de domínios)
6. Depois que o SSL ativar: Google Search Console (envie `/sitemap.xml`) e atualize o site no Perfil da Empresa no Google.
