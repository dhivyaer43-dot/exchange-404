# Exchange 404: The Night Line

**World:** Haunted. **Lost place:** a telephone exchange that closed years ago. One line still answers.

## Idea
Any missing URL lands on the exchange. The page shows which path was dialed, explains it does not exist, and keeps a Home link visible. A note on the wall hints at the secret: dial **4-0-4** on the rotary dial to hear the Night Operator's final log, which leads home. Dialing 000 gives an extra hint. Works with mouse, touch and keyboard (Tab + Enter).

## Stack
Next.js 15 (App Router), React 19, TypeScript, plain CSS. No external fonts, images or audio. The page is silent.

## Run locally
```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

## How the real 404 works
`app/not-found.tsx` is rendered by Next.js for every unmatched route, shallow or nested, with HTTP status 404. There is no catch-all route.

```bash
curl -I https://YOUR-SITE.vercel.app/ghost    # HTTP/2 404
curl -I https://YOUR-SITE.vercel.app/a/b/c    # HTTP/2 404
```

## Accessibility
Keyboard-operable dial, visible focus, aria-live status messages, prefers-reduced-motion respected, works at 360px.

## AI disclosure
Claude (Anthropic) assisted with design ideas and code. Edit this line to match your own accurate disclosure.
