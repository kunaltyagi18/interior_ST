# ST Residence

This demo property website uses the Next.js App Router, React with TypeScript and TSX,
and Tailwind CSS 4. Routes live in `src/app`, the Tailwind theme is in
`src/styles.css`, and the demo imagery is served from `public/demo/imagery`.

## Run locally

Use Node.js 20.19 or later in the 20.x line, or Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Open the URL printed by Next.js. The default is [http://localhost:3000](http://localhost:3000).

## Build and verify

```sh
npm test
npm run lint
npm run build
npm start
```

See [AGENTS.md](AGENTS.md) for the Lovable-managed parts of the repository.
