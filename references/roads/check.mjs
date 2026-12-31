// Run offline. A source URL or profile change should prompt a new visual review.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync, readdirSync} from 'node:fs'
import {publishable} from './public-policy.mjs'
import {profiles} from '../../photo-roads.js'

const local = path => new URL(path, import.meta.url)
const rows = JSON.parse(readFileSync(local('manifest.json'), 'utf8'))
assert.equal(rows.length, profiles.length)
assert.deepEqual(rows.filter(publishable).map(r => r.file).sort(), readdirSync(local('images/')).map(p => 'images/' + p).sort())
const seen = new Set()
let total = 0
for (const [index, row] of rows.entries()) {
  const profile = profiles[index]
  assert.equal(row.id, index+1)
  assert.equal(row.road, profile.road)
  assert.equal(row.source, profile.url, row.road)
  assert.equal(row.spot, profile.spot, row.road)
  assert.equal(row.note, profile.note, row.road)
  for (const [key,value] of Object.entries(row.view)) assert.equal(value, profile[key], row.road)
  assert(row.credit && row.width > 0 && row.height > 0, row.road)
  if (new URL(row.source).hostname === 'commons.wikimedia.org') assert(row.licenses.length, row.road)
  if (!publishable(row)) {
    assert.equal(row.file,null,'Uncleared original: '+row.road)
    assert.equal(row.sha256,null,row.road)
    continue
  }
  assert(row.file && row.sha256,row.road)
  const bytes = readFileSync(local(row.file))
  const hash = createHash('sha256').update(bytes).digest('hex')
  assert.equal(bytes.readUInt16BE(0), 0xffd8, row.road)
  assert.equal(hash, row.sha256, row.road)
  assert(!seen.has(hash), 'Duplicate photo for ' + row.road)
  seen.add(hash)
  total += bytes.length
}
console.log(seen.size, 'unique road photos verified against game profiles,', total, 'bytes')
