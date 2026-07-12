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
- Native Node.js production static server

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

Serve the production build locally:

```bash
pnpm start
```

The production server reads `PORT` and `HOST` from the environment. Defaults are `8080` and `0.0.0.0`.

## Deploy to Railway

The repository includes `railway.json`. Railway will:

1. Install packages using the lockfile.
2. Run `pnpm run build`.
3. Start the production server with `pnpm start`.
4. Check `/` as the deployment health endpoint.

No custom Railway build or start command is required. If commands were previously configured in the Railway dashboard, remove them so `railway.json` remains the source of truth.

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
server.mjs         # Production static server with SPA fallback
railway.json       # Railway build and deploy configuration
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
