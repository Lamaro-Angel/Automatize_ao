# Automatize

Site da Automatize, empresa de inteligência artificial e automação com base em Angola.
Em português (língua principal), inglês e francês.

## Tecnologia

React 18, TypeScript e Vite. Sem bibliotecas de animação: os carrosséis, o scroll horizontal fixo e as animações são código próprio.

## Começar

```bash
npm install
cp .env.example .env.local   # preencha VITE_WHATSAPP_NUMBER
npm run dev
```

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Verificação de tipos e build de produção |
| `npm test` | Testes unitários e de componentes (Vitest) |
| `npm run e2e` | Testes no navegador (Playwright): responsividade, idiomas, carrosséis, scroll |

## Publicar na Vercel

1. Em [vercel.com/new](https://vercel.com/new), importe este repositório. A Vercel deteta o Vite sozinha.
2. Em Settings > Environment Variables, crie `VITE_WHATSAPP_NUMBER` (ex.: `244923000000`).
3. Cada `git push` para `main` publica automaticamente.

## Estrutura

- `src/i18n/`: textos em pt, en e fr (os testes garantem que têm a mesma estrutura).
- `src/components/`: secções do site.
- `public/brand/`: logótipos em SVG. Guia em [`docs/BRAND.md`](docs/BRAND.md).
