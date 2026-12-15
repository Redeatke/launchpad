import test from 'node:test'
import assert from 'node:assert/strict'
import { ensureAppIds, findAppIndex } from '../src/modules/application-ids.js'

test('repair duplicate and missing IDs once, preserving the first ID', () => {
  const rows = [{ id: 'saved' }, {}, { id: 'saved' }]
  assert.equal(ensureAppIds(rows), true)
  assert.equal(rows[0].id, 'saved')
  assert.equal(new Set(rows.map(row => row.id)).size, 3)
  assert.ok(rows.every(row => row.id))
  assert.equal(ensureAppIds(rows), false)
  assert.equal(findAppIndex(rows, rows.slice(2)[0].id), 2)
  assert.equal(findAppIndex(rows, 'deleted'), -1)
})
