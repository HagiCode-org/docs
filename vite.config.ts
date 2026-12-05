import { defineConfig } from 'vite-plus'

export default defineConfig({
  fmt: {
    semi: false,
    // singleQuote: the source is single-quoted, and tests/r2-images.test.mjs matches `from '...'` in source text.
    singleQuote: true,
    printWidth: 200,
    ignorePatterns: [
      '**/*.md',
      '**/*.mdx',
      '**/*.json',
      '**/*.jsonc',
      '**/*.toml',
      '**/*.yaml',
      '**/*.yml',
      '**/*.html',
      'pnpm-lock.yaml',
      'dist/**',
      '.astro/**',
      'node_modules/**',
      'src/content/.generated/**',
      'src/i18n/generated/**',
    ],
  },
  lint: {
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
    // typeCheck is off: Vite+'s own checker disagrees with tsc (virtual Astro/Starlight modules). `pnpm run typecheck` owns type checking.
    options: { typeAware: true },
  },
})
