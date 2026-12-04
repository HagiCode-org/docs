import assert from 'node:assert/strict';
import { mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  auditGeneratedDocsImports,
  collectRelativeImports,
  main,
} from '../scripts/verify-generated-docs-imports.mjs';

async function createFixture(files) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'generated-docs-imports-'));
  for (const [relativePath, content] of Object.entries(files)) {
    const filePath = path.join(root, relativePath);
    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(filePath, content);
  }
  return root;
}

const button = "import InstallButton from '../../../../../components/InstallButton';\n";

test('collectRelativeImports finds imports and skips fenced samples and package imports', () => {
  const source = [
    "import A from '../a';",
    "import pkg from '@astrojs/starlight/components';",
    '```js',
    "import Sample from '../sample';",
    '```',
    "export { B } from './b.mjs';",
  ].join('\n');
  assert.deepEqual(collectRelativeImports(source), [
    { line: 1, specifier: '../a' },
    { line: 6, specifier: './b.mjs' },
  ]);
});

test('accepts imports that resolve to a component file', async () => {
  const root = await createFixture({
    'src/components/InstallButton.tsx': 'export default null;',
    'src/content/.generated/docs/en-US/installation/desktop.mdx': button,
  });
  const result = await auditGeneratedDocsImports({ root });
  assert.equal(result.checked, 1);
  assert.deepEqual(result.problems, []);
  assert.equal(await main({ root, log() {}, error() {} }), 0);
});

test('reports an import that is one directory level short', async () => {
  const root = await createFixture({
    'src/components/InstallButton.tsx': 'export default null;',
    'src/content/.generated/docs/zh-Hant/installation/desktop.mdx':
      "import InstallButton from '../../../../components/InstallButton';\n",
  });
  const errors = [];
  const code = await main({ root, log() {}, error: (line) => errors.push(line) });
  assert.equal(code, 1);
  assert.match(errors.join('\n'), /zh-Hant\/installation\/desktop\.mdx:1 {2}\.\.\/\.\.\/\.\.\/\.\.\/components\/InstallButton/u);
});

test('fails when the generated tree has not been materialized', async () => {
  const root = await createFixture({ 'README.md': 'x' });
  const errors = [];
  assert.equal(await main({ root, log() {}, error: (line) => errors.push(line) }), 1);
  assert.match(errors.join('\n'), /prepare:docs-content/u);
});
