import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

import { makeContext, rewriteDocument } from '../translations/publish.mjs'

const docsRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

function publish(text, { doc = 'installation/desktop.mdx', locale = 'ja-JP' } = {}) {
  const warnings = []
  const out = rewriteDocument(text, makeContext({ doc, locale, translatedText: text, warnings }))
  return { out, warnings }
}

// The materializer resolves a translated page's relative imports from the virtual route directory
// src/content/docs/<locale>/<dir>, so this is the directory a published import has to reach from.
function resolvesFromRouteDirectory(locale, dir, specifier) {
  return path.resolve(docsRoot, 'src/content/docs', locale, dir, specifier)
}

test('a relative component import gains one ../ on publish, like a relative image', () => {
  const { out, warnings } = publish(
    "import InstallButton from '../../../components/InstallButton';\n\n![cover](../img/cover.png)\n",
  )
  assert.equal(
    out.split('\n')[0],
    "import InstallButton from '../../../../components/InstallButton';",
  )
  assert.match(out, /!\[cover\]\(\.\.\/\.\.\/img\/cover\.png\)/u)
  assert.deepEqual(warnings, [])
})

test('relative imports and relative images take the same extra ../', () => {
  const cases = [
    ['../img/a.png', '../../img/a.png'],
    ['./img/a.png', '../img/a.png'],
    ['../../../components/X', '../../../../components/X'],
    ['./X', '../X'],
  ]
  for (const [from, to] of cases) {
    assert.equal(publish(`import X from '${from}';`).out, `import X from '${to}';`, `import ${from}`)
  }
  for (const [from, to] of cases.slice(0, 2)) {
    assert.equal(publish(`![alt](${from})`).out, `![alt](${to})`, `image ${from}`)
  }
})

test('every relative import form is rewritten', () => {
  const { out } = publish(
    [
      "import '../styles.css';",
      'import Card, { Badge } from "../../components/Card";',
      "import type { Props } from '../../../types';",
      "export { default as Hero } from '../../components/Hero';",
      "export * from '../../components/all';",
      '',
    ].join('\n'),
  )
  assert.equal(
    out,
    [
      "import '../../styles.css';",
      'import Card, { Badge } from "../../../components/Card";',
      "import type { Props } from '../../../../types';",
      "export { default as Hero } from '../../../components/Hero';",
      "export * from '../../../components/all';",
      '',
    ].join('\n'),
  )
})

test('multi-line relative imports and re-exports take the same extra ../', () => {
  const { out, warnings } = publish(
    [
      'import {',
      '  A,',
      '  B',
      "} from '../../../components/Multi';",
      'export {',
      '  C',
      '} from "../../components/C";',
      "import type {",
      "  Props",
      "} from './types';",
      '',
    ].join('\n'),
  )
  assert.equal(
    out,
    [
      'import {',
      '  A,',
      '  B',
      "} from '../../../../components/Multi';",
      'export {',
      '  C',
      '} from "../../../components/C";',
      "import type {",
      "  Props",
      "} from '../types';",
      '',
    ].join('\n'),
  )
  assert.deepEqual(warnings, [])
})

test('non-relative imports are left alone', () => {
  const text = [
    "import Card from '@/components/Card.astro';",
    "import { LinkCard } from '@astrojs/starlight/components';",
    "import logo from '/img/logo.png';",
    '',
  ].join('\n')
  assert.equal(publish(text).out, text)
})

test('import-like lines inside fenced code are not rewritten', () => {
  const text = ['```mdx', "import InstallButton from '../../../components/InstallButton';", '```', ''].join('\n')
  assert.equal(publish(text).out, text)
})

test('a published component import reaches the component from the route directory', () => {
  for (const locale of ['ja-JP', 'zh-Hant']) {
    const { out } = publish(
      "import InstallButton from '../../../components/InstallButton';\n",
      { locale },
    )
    const specifier = /from '([^']+)'/u.exec(out)[1]
    assert.equal(
      resolvesFromRouteDirectory(locale, 'installation', specifier),
      path.join(docsRoot, 'src/components/InstallButton'),
      `${locale} import ${specifier}`,
    )
  }
})

test('the accepted ja-JP desktop page publishes with the four-level InstallButton import', () => {
  const source = path.join(docsRoot, 'translations/locales/ja-JP/content/installation/desktop.mdx')
  const { out, warnings } = publish(fs.readFileSync(source, 'utf8'), { locale: 'ja-JP' })
  assert.match(out, /^import InstallButton from '\.\.\/\.\.\/\.\.\/\.\.\/components\/InstallButton';$/mu)
  assert.deepEqual(warnings, [])
})
