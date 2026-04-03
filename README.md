# Nitpick

Paste code, get a review. Powered by Claude.

**[nitpick.dev](https://robotjeans.github.io/nitpick/)**

---

Built with React 19, TypeScript, Tailwind, Monaco Editor, and Zustand. Streams responses directly from the Anthropic API in the browser — no backend.

Your API key lives only in `sessionStorage` and is gone when you close the tab.

## Running locally

```bash
pnpm install
pnpm dev
```

You'll need an [Anthropic API key](https://console.anthropic.com) to use it.

## Deploying

Pushes to `main` deploy automatically to GitHub Pages. If you fork it, update `base` in `vite.config.ts` to match your repo name.
