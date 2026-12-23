# Vikas Bhat — Engineering Portfolio

A recruiter-facing portfolio built with Next.js, React, TypeScript, and Tailwind CSS. It presents evidence-led case studies across quality engineering, open-source agent framework contributions, AI evaluation, and cloud-native research.

## Content architecture

The profile README in [Vikas1024/Vikas1024](https://github.com/Vikas1024/Vikas1024) is the canonical source for portfolio content.

- Structured profile data lives in a hidden `PORTFOLIO_DATA` block inside the profile README.
- `scripts/sync-profile.mjs` extracts and validates that data into `src/data/profile.json`.
- The Next.js page renders featured projects, interview assignments, capabilities, metrics, and education from that generated JSON.
- The scheduled GitHub Actions workflow syncs every day and also supports manual runs and repository-dispatch events.
- Project maturity labels are retained. Interview assignments remain separate from original projects and upstream contributions.

Do not edit `src/data/profile.json` by hand. Update the profile README data block, then run:-

```bash
npm run sync:profile
```

## Local development

Requirements: Node.js 22+ and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Validation

```bash
npm run lint
npm run build
```

GitHub Actions runs lint and a production build on pushes and pull requests to `main`.

## Deployment — Netlify

This project uses Next.js App Router. Netlify supports Next.js App Router deployments with automatic framework detection and its maintained OpenNext adapter.

1. Sign in to [Netlify](https://app.netlify.com/).
2. Choose **Add new project → Import an existing project**.
3. Connect GitHub and select `Vikas1024/vikas-portfolio`.
4. Use the repository's `netlify.toml` settings: build command `npm run build`; publish directory `.next`.
5. Deploy from the `main` branch. Netlify will deploy subsequent successful pushes automatically.

The site is not considered live until Netlify returns a production URL and that URL passes a public availability check.

## Design direction

An editorial, dark, high-contrast visual system with restrained lime accents. The site emphasizes:
- A clear senior engineering proposition.
- Evidence and selected upstream contributions.
- Four flagship projects with honest maturity labels.
- Interview assignments in a separate supporting section.
- Responsive layouts, keyboard focus states, and reduced-motion support.

The design takes inspiration from the clarity and polish of strong engineering portfolios, while keeping its own layout, copy, and visual identity.

## Links

- [GitHub profile and source content](https://github.com/Vikas1024/Vikas1024)
- [Portfolio source repository](https://github.com/Vikas1024/vikas-portfolio)
- [LinkedIn](https://www.linkedin.com/in/vikas-bhat-727b2556/)
