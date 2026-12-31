# DiegoJP · Full-stack portfolio

[English](https://diegoperez-3.github.io/portfolio-v7/en/) · [Español](https://diegoperez-3.github.io/portfolio-v7/)

My portfolio covers offline checkout, restaurant orders, a desktop planner and four client websites. The [DeltaNube POS case study](https://diegoperez-3.github.io/portfolio-v7/en/#delta-pos) is a good place to start.

## Two languages, one set of projects

Astro builds separate pages for Spanish and English. Both read [the same project data](src/data/portfolio.ts) and use the same project IDs. Switching languages while reading a case study keeps that project in view.

## Interaction and motion

The [portrait](src/components/PlanetHero.tsx) follows the pointer and smiles when you click or tap it. Projects, websites and the technology dial have their own controls, so visitors can scroll straight past any section. The menu includes a pause control, and the site respects reduced motion preferences.

## Local development

Node.js 24 matches the [Pages workflow](.github/workflows/deploy.yml).

```sh
npm ci
npm run dev
```

The local routes are `/` and `/en/`. Run `npm run build` for type checking and a static build. GitHub Actions sets `PAGES_BASE=/portfolio-v7/` for deployment.

[Third-party credits and licenses](THIRD_PARTY_NOTICES.md)
