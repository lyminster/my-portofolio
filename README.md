# Rommy Gautanto Portfolio

Personal portfolio website for Rommy Gautanto, a Senior Full-Stack Developer working across banking systems, backend services, frontend applications, and delivery infrastructure.

## Highlights

- Responsive light and dark themes with saved user preference
- Scroll-triggered reveal animations with reduced-motion support
- Professional experience timeline and technology playground
- Expandable case studies with real project screenshots
- Downloadable updated CV
- Personal projects including Jago Wedding and Pharmacy Point of Sale

## Tech Stack

- Angular 20 with standalone components and strict TypeScript
- Angular Signals and RxJS
- SCSS and Tailwind CSS
- Motion.dev for scroll-linked animation, staggered entrances, and viewport reveals
- Simple Icons for local SVG technology logos
- Lightweight Caddy Alpine production runtime

## Requirements

- Node.js 20.19 or newer
- pnpm 9.15.9

The repository declares its package manager in `package.json`, so Corepack can select the expected pnpm version.

```bash
corepack enable
corepack prepare pnpm@9.15.9 --activate
```

## Local Development

Install dependencies:

```bash
pnpm install
```

Run the Angular development server:

```bash
pnpm start:dev
```

Open `http://localhost:4200`.

## Production Build

Build the optimized Angular application:

```bash
pnpm run build
```

Serve the production build locally with the small native Node preview server:

```bash
pnpm start
```

The local preview server reads `PORT` and `HOST` from the environment. Defaults are `8080` and `0.0.0.0`.

## Deploy to Railway

The repository includes a multi-stage `Dockerfile`, `Caddyfile`, and `railway.json`. Railway will:

1. Build Angular using Node and the pnpm lockfile.
2. Copy only the generated static files into a small Caddy Alpine image.
3. Serve compressed static assets without Node or `node_modules` in production.
4. Check `/health` as the deployment health endpoint.

No custom Railway build or start command is required. If commands were previously configured in the Railway dashboard, remove them so the Dockerfile and `railway.json` remain the source of truth.

For a low-traffic portfolio, also enable **Settings → Deploy → Serverless** in Railway. The service can sleep after inactivity and wake on the next visit, trading a small cold-start delay for lower compute usage.

### Fix for `packages field missing or empty`

Railway currently installs this project with pnpm 9. A `pnpm-workspace.yaml` file must explicitly declare at least one workspace package. This repository uses:

```yaml
packages:
  - '.'
```

Without that entry, deployment stops during `pnpm install --frozen-lockfile` before Angular begins building.

## Project Structure

```text
src/app/
|-- core/          # Theme and application-wide services
|-- features/      # Portfolio sections
|-- layouts/       # Header and shared page layout
|-- models/        # Typed portfolio data contracts
`-- shared/        # Reusable components and directives

public/assets/     # Portrait, CV, and project screenshots
server.mjs         # Small local production-build preview server
railway.json       # Railway build and deploy configuration
Dockerfile         # Multi-stage Angular build and minimal Caddy runtime
Caddyfile          # Compression, caching, SPA fallback, and health check
```

## Available Commands

| Command | Purpose |
| --- | --- |
| `pnpm start:dev` | Run the Angular development server |
| `pnpm run build` | Create the optimized production build |
| `pnpm start` | Serve the production build using Railway's `PORT` |
| `pnpm test` | Run Angular unit tests once |

## Live Projects

- [Jago Wedding Online](https://jago-wedding.up.railway.app)

## Contact

- Email: `rommygautanto@gmail.com`
- LinkedIn: [rommy-gautanto](https://www.linkedin.com/in/rommy-gautanto)
