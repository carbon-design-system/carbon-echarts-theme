# ADR 0009 — Generated StackBlitz examples instead of inline code tabs

**Status:** Accepted  
**Date:** 2026

---

## Context

The showcase site showed each example's code in tabs (React, Angular, Vue, Svelte, Vanilla JS).
The tab contents were hand-written template strings wrapped around a copy of the option. They
could drift from the chart that rendered above them and were not compiled anywhere: the Vue and
Svelte snippets pasted `export const option` into positions where it is invalid. The first
attempt at runnable examples was one Vite app per chart type in a top-level `examples/` folder, opened through a
GitHub-based StackBlitz URL, which only covered React and added a `package.json`, tsconfig and
lockfile entry per chart type.

`@carbon/charts` solved this by building a StackBlitz project per framework in the browser when
a button is clicked, and showing no inline code.

## Decision

- Each example is a single self-contained file, `packages/site/src/data/echarts/<chart>/<slug>.ts`,
  exporting `option`.
  It is the source for both the rendered chart and the example code.
- `packages/site/src/stackblitz/` builds a StackBlitz `Project` per framework (React, Vanilla JS, Vue,
  Svelte, Angular) in the browser, with `@stackblitz/sdk`. The variant file is written verbatim
  as `src/option.ts`.
- A launcher bar below each chart opens the project. Inline framework code tabs are removed for
  pages that have a variant file.
- There is no separate examples package and no per-chart app: variants and generators live in the
  site and are typechecked by its `tsc`.
- Generated projects use plain `echarts.init`, not framework adapters.
- Carbon packages and `echarts` are `latest` in generated projects.

## Rationale

- **One source of truth.** The code a user opens is the file that rendered the chart above it.
- **All five frameworks are runnable**, and each generator was verified by installing,
  typechecking and building the project it produces.
- **No adapters**, consistent with [ADR 0002](./0002-no-framework-adapters.md). The adapters are
  third-party, have conflicting `echarts` and framework peer ranges (for example `ngx-echarts`
  22 needs Angular 22, `svelte-echarts` peers `echarts ^5`), and each exposes the chart instance
  differently, which the toolbar needs.
- **Low maintenance per chart.** Adding an example is one file; no package, config or lockfile
  entries.
- **`latest`** keeps examples on the published theme and avoids a version bump per release.

## Consequences

- Examples must stay self-contained: no relative imports (except shared data, below), and only `echarts`,
  `@carbon/echarts-theme`, its `/presets` subpath and `@carbon/colors`. ESLint enforces the
  relative-import rule.
- Datasets shared across libraries live in `src/data/<chart>/<name>.ts`. A variant imports them as
  `import { data } from '../../<chart>/<name>'` and `ExampleEmbed` inlines that file into
  `option.ts` before export, so projects stay self-contained. Only that import form is allowed.
- Opening an example needs a network connection and a package install in the browser.
- Unreleased theme changes on `main` do not appear in StackBlitz until published. A variant that
  uses a preset not yet released would fail to compile there.
- The generated projects are not covered by automated tests. Their correctness relies on manual
  checks when boilerplate or toolchain versions change.
- Pages that still pass inline `optionCode` keep their code tabs (`frameworkTemplates.ts`) until
  they are migrated to `data/echarts/<chart>/`.
