# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## AI tutor Worker

The tutor and Daily Disputation send the selected persona, recent messages and relevant course or question context to the configured Cloudflare Worker and OpenAI. Avoid sharing sensitive information in a dialogue. Conversations are also stored in the user's browser. OpenAI response storage is disabled in the request; provider retention policies still apply.

The Worker in `worker/` uses `gpt-4.1-mini`. It requires the `OPENAI_API_KEY` Worker secret and both rate-limit bindings in `worker/wrangler.toml`. For Cloudflare Workers Builds, connect the existing Worker to the repository, set the production branch to `main`, the root directory to `worker`, and the deploy command to `npx wrangler deploy`. Deploy **to the existing Worker with the secret**, not a new one. Alternatively, from a terminal authenticated to the correct Cloudflare account with Wrangler installed:

```sh
cd worker
wrangler deploy --name YOUR_EXISTING_WORKER_NAME
```

Find the Worker name in Cloudflare's Workers & Pages dashboard. The configured frontend endpoint is `https://withered-poetry-e8c1.kadimahiu.workers.dev`; if deploying elsewhere, update `src/lib/aiTutor.js`. Never put the API key in source code or a Vite environment variable.

The Worker only accepts browser requests from `https://opuim514.github.io`. It applies approximate per-IP and global per-location rate limits and bounds request and response sizes. CORS is **not authentication**: non-browser clients can spoof the origin, and rate limits can be exceeded or distributed across locations. Configure provider spending limits or prepaid balances, usage alerts, and additional access controls before relying on this public endpoint. If the Worker or model is unavailable, the UI labels its limited local fallback explicitly.

## Before enabling real user accounts

The demo’s entity schemas are not production-hardened. Before enabling real accounts, restrict certificate and course-completion creation to trusted, verified server-side logic, and protect emails and participant lists from public reads.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
