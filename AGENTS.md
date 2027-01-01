# HagiCode Docs - Agent Configuration

## Root Configuration

Inherits all behavior from `/AGENTS.md` at the monorepo root. Local rules extend or override the root file for this repository.

## Project Context

This repository is the standalone HagiCode documentation site built with Astro and Starlight.

- User docs, guides, and reference pages live here.
- Blog content and release-note related flows also run here.
- The marketing website lives in `repos/site`.

## Working Directory

Run commands from `repos/docs/`.

## Key Commands

Run from `repos/docs/`. Most commands chain `prepare:docs-runtime` first so generated locale resources and the assembled content tree exist before Astro or TypeScript run.
For a no-build first pass, use `pnpm run test:fast`; it prepares the docs runtime and runs TypeScript checking only, so it does not validate rendered pages or production output. Use the full build commands for release and CI verification.

```bash
pnpm install
pnpm run dev
pnpm run build
pnpm run build:ci
pnpm run preview
pnpm run test:fast
pnpm run typecheck
pnpm run verify:blog
```

`dev` and `preview` listen on `PORT_DOCS` (default `31265`). `build:ci` is what `.github/workflows/docs-ci.yml` runs (Node 24): `build` plus `verify:blog-sidebar-i18n` and `verify:hagilight-build` (built-page, GA-tag, and AVIF-output tests).

### i18n (hagi18n)

```bash
pnpm run i18n:check      # audit + stale generated-resource check + doctor
pnpm run i18n:audit
pnpm run i18n:doctor
pnpm run i18n:generate   # refresh src/i18n/generated resources
pnpm run i18n:sync       # dry-run sync from en-US to all target locales
pnpm run i18n:prune      # dry-run prune
```

### Release notes

```bash
pnpm run release-notes:fetch
pnpm run release-notes:materialize
pnpm run release-notes:sync
pnpm run verify:release-notes:input
pnpm run verify:release-notes:output
pnpm run test:release-notes
```

### Snapshot sync

Comparison article data (`*-vs-hagicode`) is not synced; it comes from the installed `@hagicode/hagilight-core` package.

### Screenshots

```bash
pnpm run screenshots:scan-metadata
pnpm run screenshots:sync
```

### Article images

```bash
pnpm run verify:docs-image-references   # read-only audit of body image references
pnpm run test:docs-image-references
```

### R2 images

Images from the img-gen R2 library reach Docs only through `r2-images.manifest.json`, the list of adopted images and of surfaces that stay unchanged.

```bash
pnpm run import:r2-images                       # download manifest objects into src/assets/r2/, verify, then write
node ./scripts/import-r2-images.mjs --check    # offline: vendored files match the manifest
pnpm run test:r2-images                         # manifest, files, usage, budgets, built HTML (run pnpm run build first for the HTML part)
pnpm run test:r2-random-image                   # picker: pick, load, error, timeout, save-data, unchanged box
```

- Album: the only album in use is `cat-head-gallery` (each slot pool in `r2-images.manifest.json` is the 50 audited keys minus that slot's default, every key at or under 40 KiB). `ALLOWED_ALBUMS` in `scripts/import-r2-images.mjs` lists the albums this repository may vendor from; the importer refuses any other album before it downloads, and `pnpm run test:r2-images` checks the allowlist. To add an album, audit every candidate on contact sheets, record rejects and the verdict in `audit`, then add it to the allowlist in the same change.
- Every R2 image has a vendored default under `src/assets/r2/` imported through Astro `<Picture>` (AVIF and WebP, width and height, `loading="lazy"` unless it is the first visible image). Never reference an R2 URL or a `public/` path for a default.
- Only decorative slots may take a random pool. A pool is an explicit list of 12 to 200 keys from one album, each under the slot's byte cap, baked into the `<picture>` as `data-r2-pool`. `src/scripts/r2-random-image.ts` picks one key uniformly per page view, preloads it with `Image()` and swaps it in only if it loads within 3 s. The default stays on error, timeout, save-data or with scripts off. Screenshots and figures a page refers to never get a pool.
- Adding an image: pick an entry from a published album, audit it (contact sheet, text, brand, privacy) and record the verdict in its `audit` field, add the entry, run `pnpm run import:r2-images`, then import it in the component and run `pnpm run test:r2-images`. A surface that takes no image goes in `unchangedSurfaces` with a one-line reason.
- Meaningful images need alt text in every Docs locale in the hagi18n files; decorative images use empty alt and `aria-hidden="true"`.
- Do not hot-link `img-gen.hagicode.com` from Markdown, MDX, Astro templates or `public/`. The only R2 requests at runtime are the picker's single pool image, and the only R2 data in static HTML is the pool list.
- `repos/gallery` and `repos/img-gen` are read-only references for album names, index shape and object keys. Do not edit them or republish R2 objects from here.

### Tests

```bash
pnpm run test:runtime-version-index   # vp test run (Vite+ test runner); chains prepare:docs-runtime
```

Script and content workflow tests in `tests/` use `node --test` and have per-area `test:*` scripts in `package.json` (for example `test:blog-seo-description`, `test:structured-articles`).
`test/rss-output.test.mjs` (singular `test/`) checks built RSS feeds in `dist/` and has no npm script; run it with `node --test` after a build. Other read-only gates: `verify:docs-entry-language` (run after a build), `verify:traffic-entry-contract`, `verify:desktop-version-guidance`.

### Translation reporting

```bash
pnpm run report:translation
pnpm run translate:missing:pi
pnpm run translate:missing:claude
pnpm run verify:docs-translation
```

Blog translation and SEO helpers:

```bash
pnpm run report:blog-translation
pnpm run verify:blog-i18n                 # blog i18n build check; `build:verify-blog-i18n` builds first
pnpm run verify:blog-translation-quality  # add :ci to fail on findings
pnpm run sync:blog-seo-descriptions       # dry-run; use :write to apply
pnpm run indexnow:dry-run                 # preview the IndexNow submission
```

## PostHog Site Events

`src/lib/posthog-events.ts` holds the frozen event table and the capture wrapper that every HagiCode site shares. The wrapper sends nothing when `window.posthog` is missing, when the visitor has opted out, or when `capture` throws. It queues the event while the PostHog stub has not loaded. It keeps only the keys in the event's table row, and only string, finite number or boolean values that match the row's kind (enumerations are exact matches; strings are capped at 128 characters). It never sends URLs, paths, query strings, free text or the hagilight super properties (`site_id`, `site_framework`, `hagilight_version`, `locale`, `page_type`).

Only `src/components/InstallButton.tsx` calls the wrapper.

| Event | Sent when | Properties |
|-------|-----------|------------|
| `download_desktop_windows`, `download_desktop_macos`, `download_desktop_linux` | A visitor activates a primary-source download: the China or GitHub button, or the same two links in the version dropdown. The platform is the one the resolved download model belongs to. Torrent links and disabled sources send nothing. | `platform` (`windows`, `macos`, `linux`), `architecture` (`x64`, `arm64`, `unknown`), `asset_type` (the `AssetType` value, for example `linux-appimage`), `source` (`accelerated` or `github`), `app_version` (the index version without a leading `v`) |
| `open_microsoft_store` | The Windows primary store button (`install_primary`) or the store badge shortcut (`install_shortcut`) is activated. | `source` (`install_primary` or `install_shortcut`) |
| `open_steam_store` | The Steam shortcut is activated. | `source` (`install_shortcut`) |

Deduplication rule: the install controls carry `gaEventAttributes`, so one click can also produce hagilight's `cta_click`. The business event above is the canonical record of that click. Dashboards must not add these events to `cta_click` counts.

Tests: `src/lib/posthog-events.test.ts` (wrapper rules and the exact allowlisted set for every row) and the `InstallButton PostHog events` block in `src/components/__tests__/InstallButton.test.tsx`.

## Deployment

`.github/workflows/docs-deploy-gh-pages.yml` runs `build:ci` on pushes to `main` (or manually) and publishes to gh-pages, then warms the deployed domains with `scripts/warm-deployment-domains.mjs`. `.github/workflows/indexnow.yml` runs `pnpm run indexnow:submit` daily and on demand. The Azure Static Web Apps workflow is paused (manual dispatch only), and `esa.jsonc` holds the ESA build settings. `Dockerfile` builds the site into a static nginx image; its build arguments `NPM_REGISTRY` (public registry by default), `BUILD_SCRIPT` (default `build`) and `BUILD_ATTEMPTS` (default 3) can be overridden. Do not change deployment config as part of content work.

## Videos

- `src/data/videos/series.json` is the committed snapshot of the brand film, the 《HagiCode 实战录》 episodes and the overview short (no page shows the brand film or the short now). Regenerate it with `pnpm run videos:sync` (reads `../gallery` and `../site`, both read-only); never edit URLs by hand. The build reads only the snapshot.
- `<Episode n={11} />` (`src/components/Episode.astro`) puts one episode under a heading. Write the same tag in the baseline page and in all nine translations at the same position, and check the episode's description against the section first.
- Topic grouping and the Docs page of each episode are in `src/data/videos/topics.mjs`; topic titles and player strings are in the `videos` i18n namespace. `pnpm run test:videos` checks that every episode is grouped and links to an existing page. The index page is `field-notes.mdx`.
- The overview page (`ProductVideoShowcase.astro`) and Quick Start play the full introduction (`OverviewFilm.astro`) from `video.hagicode.com/long-film/`, as the website's hero does: portrait below 768px, AV1 with an H.264 fallback, posters in `src/assets/video/`.
- All players share `src/scripts/video-player.ts`: load on click, one at a time, no automatic start with save-data or reduced motion. It reports `playVideo:<id>` to Google Analytics (`navigation`, location `docs_video`); Gallery links are tagged `gallery:<id>`.

## Key Paths

- `src/content/docs/`: documentation and blog content
- `src/content/translations/docs/<locale>/`: non-baseline localized docs authoring files (canonical locale codes such as `en-US`, `zh-Hant`)
- `src/content/.generated/docs/`: build-time assembled Starlight input tree generated by `prepare:docs-content`; do not edit directly
- `src/assets/art/`: pre-generated section headers, spot illustrations and blog covers, with their prompts in `catalog.json`. Check it before generating new art; see `src/assets/art/README.md`.
- `src/components/`: custom site components. `ProductVideoShowcase.astro` plays product videos from the R2 bucket behind `video.hagicode.com`; the image rules under R2 images do not cover them. New video URLs come from the `web.json` that `video-go`'s `films/web_export.py` writes.
- `src/integrations/`: local Astro integrations loaded by `astro.config.mjs` (Starlight blog wrapper without tag pages, cached link validator, Pagefind rehype optimisation)
- `src/lib/`: shared helpers (blog i18n, release notes, PostHog events), with tests beside them
- `src/i18n/locales/`: source-of-truth YAML UI strings per locale
- `src/i18n/generated/`: committed generated locale resources imported by `astro.config.mjs`
- `src/data/release-notes/`: release-note source data and materialized output
- `scripts/`: content preparation, verification, and sync tooling
- `tests/`: script and content workflow tests
- `translations/`: state and output of the unattended doc-translation skill; `translations/README.md` lists what humans may edit (`profile.yaml`, glossary entries, snapshot retry fields). Accepted copies reach the site through `translations/publish.mjs` into `src/content/translations/docs/<locale>/`
- `shared/`: shared TypeScript sources with their own `package.json`
- `product-coverage/`: internal checklists (`web-features.md`, `platform-and-scenarios.md`) that match each product feature against the Docs page that covers it and the source it was checked against. They are not published, and nothing in the repository reads them; each file's header defines its status values
- `templates/seo/`, `prompts/`: SEO article templates and prompts used by the SEO article workflow
- `.hagicode/project.yaml`: MonoSpecs project declaration. `skillKits` lists the Skill Kits this repository uses (`writer`, `localization`, `marketing`) and its `hagicode-extend` workflow (`local-hub-source`). Check `hagi:monospecs` before changing it.

## Agent Guidelines

- Favor clear documentation structure over marketing language.
- Keep content in Markdown or MDX patterns already established in the repo.
- Preserve frontmatter, heading structure, internal links, and verification-script expectations.
- Use repo scripts for content materialization, translation, release notes, and screenshot workflows instead of editing generated output directly.
- Keep docs-specific concerns here; broader product marketing belongs in `repos/site`.
- Tag new calls to action for Google Analytics with `gaEventAttributes()`.
- Every web demo tour has a button on the Docs page that covers it: `<TryDemo tour="<id>" />` under the matching heading, with `step="<key>"` for a section about one step (`src/components/TryDemo.astro`). Write the same tag in the baseline page and in all nine translations, under the heading at the same position, and import the component with `import TryDemo from '@/components/TryDemo.astro';`. Tour ids and step keys are in `repos/web/web/src/web-demo/tour-<id>.ts`.
- Git: workflow form `local-hub-source` (see `hagi:repo-workflow`). Commit on `main` and `git push origin main` to the NAS hub. `.gitea/workflows/sync-main.yml` relays `main` to GitHub (fast-forward only, on push and every 30 minutes). Never push to the GitHub remote directly, and never force-push.

## References

- `README.md`
- `PRODUCT.md`
- `DESIGN.md`
- `SEO_ARTICLE_WORKFLOW.md`
- `SCREENSHOT_METADATA_WORKFLOW.md`
- `scripts/`

## Package management

- The repository uses pnpm, pinned in `package.json` `packageManager`. Run `corepack enable` once, then `pnpm install`. `pnpm-lock.yaml` is the only lockfile; do not commit `package-lock.json`.
- Settings live in `pnpm-workspace.yaml`. `allowBuilds` lists the dependencies whose install scripts may run (reviewed individually, `false` means reviewed and denied); review any new dependency that has an install script and add it there.
- A local registry mirror belongs in `~/.npmrc` only. Never commit a `registry=` line or a mirror URL; `pnpm run check:registry` (also run in CI) fails on any non-`registry.npmjs.org` `tarball` in the lockfile and on mirror hosts in tracked files.
- Undeclared imports fail under pnpm's strict layout: declare the package instead of hoisting it.
