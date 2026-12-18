import assert from 'node:assert/strict'
import test from 'node:test'

import { getManagedTipsArticle, resolveTipsLocale } from '../src/lib/tips.mjs'

void test('tips article resolves route locale aliases and keeps grouped content available', () => {
  assert.equal(resolveTipsLocale('root'), 'zh-CN')
  assert.equal(resolveTipsLocale('en'), 'en-US')

  const article = getManagedTipsArticle('en-US')
  assert.ok(article.totalTips > 0)
  assert.ok(article.groups.length > 0)
  assert.equal(article.groups[0].tips.length > 0, true)
})
