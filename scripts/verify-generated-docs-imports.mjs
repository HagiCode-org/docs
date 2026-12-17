import { existsSync, statSync } from 'node:fs'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const docsRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

export const generatedDocsRoot = 'src/content/.generated/docs'

const resolvableExtensions = ['', '.tsx', '.ts', '.jsx', '.js', '.mjs', '.astro', '.json', '.mdx', '.md']
const importPattern = /^\s*(?:import|export)\s+(?:[^'"\n]+?\s+from\s+)?(['"])(\.{1,2}\/[^'"]*)\1/u
const imagePattern = /!\[[^\]]*\]\(\s*<?(\.{1,2}\/[^)\s>"']*)/gu
const fencePattern = /^ {0,3}(`{3,}|~{3,})/u

function isFile(candidate) {
  return existsSync(candidate) && statSync(candidate).isFile()
}

export function resolvesToFile(fromDirectory, specifier) {
  const target = path.resolve(fromDirectory, specifier.replace(/[?#].*$/u, ''))
  for (const extension of resolvableExtensions) {
    if (isFile(`${target}${extension}`)) return true
  }
  return ['index.tsx', 'index.ts', 'index.js', 'index.mjs', 'index.astro'].some((name) => isFile(path.join(target, name)))
}

// Walks the lines of a document outside fenced code samples.
function scanOutsideFences(source, visit) {
  let fence = null
  source.split(/\r?\n/u).forEach((line, index) => {
    const fenceMatch = line.match(fencePattern)
    if (fence) {
      if (fenceMatch && fenceMatch[1][0] === fence[0] && fenceMatch[1].length >= fence.length) fence = null
      return
    }
    if (fenceMatch) {
      fence = fenceMatch[1]
      return
    }
    visit(line, index + 1)
  })
}

// Relative imports and re-exports at the start of a line, skipping fenced code samples.
export function collectRelativeImports(source) {
  const found = []
  scanOutsideFences(source, (line, lineNumber) => {
    const match = line.match(importPattern)
    if (match) found.push({ line: lineNumber, specifier: match[2] })
  })
  return found
}

// Relative Markdown image references, `![alt](../img/a.avif)`, skipping fenced code samples.
// The build turns these into imports, so a wrong directory depth only fails inside vite.
export function collectRelativeImageReferences(source) {
  const found = []
  scanOutsideFences(source, (line, lineNumber) => {
    for (const match of line.matchAll(imagePattern)) found.push({ line: lineNumber, specifier: match[1] })
  })
  return found
}

async function listMdxFiles(directory) {
  const files = []
  async function walk(current) {
    for (const entry of await readdir(current, { withFileTypes: true })) {
      const entryPath = path.join(current, entry.name)
      if (entry.isDirectory()) await walk(entryPath)
      else if (/\.mdx?$/u.test(entry.name)) files.push(entryPath)
    }
  }
  await walk(directory)
  return files
}

export async function auditGeneratedDocsImports({ root = docsRoot, generatedRoot = generatedDocsRoot } = {}) {
  const generatedDirectory = path.join(root, generatedRoot)
  if (!existsSync(generatedDirectory)) {
    return { checked: 0, files: 0, problems: [], missingTree: true }
  }

  const problems = []
  let checked = 0
  const files = await listMdxFiles(generatedDirectory)
  for (const file of files) {
    const source = await readFile(file, 'utf8')
    for (const { line, specifier } of [...collectRelativeImports(source), ...collectRelativeImageReferences(source)]) {
      checked += 1
      if (!resolvesToFile(path.dirname(file), specifier)) {
        problems.push({ file: path.relative(root, file), line, specifier })
      }
    }
  }
  return { checked, files: files.length, problems, missingTree: false }
}

export async function main({ root = docsRoot, log = console.log, error = console.error } = {}) {
  const result = await auditGeneratedDocsImports({ root })
  if (result.missingTree) {
    error(`[generated-imports] ${generatedDocsRoot} not found; run "pnpm run prepare:docs-content" first.`)
    return 1
  }
  if (result.problems.length > 0) {
    error(`[generated-imports] ${result.problems.length} relative import(s) or image reference(s) do not resolve:`)
    for (const { file, line, specifier } of result.problems) {
      error(`  ${file}:${line}  ${specifier}`)
    }
    error(
      '[generated-imports] The generated tree is rebuilt from src/content/docs and src/content/translations/docs; ' +
        'fix the import or image path in the matching authoring file (compare with a locale that builds, e.g. ja-JP), not in .generated.',
    )
    return 1
  }
  log(`[generated-imports] verified ${result.checked} relative imports and image references in ${result.files} generated docs`)
  return 0
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = await main()
}
