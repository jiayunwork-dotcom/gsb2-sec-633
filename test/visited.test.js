const test = require('node:test')
const assert = require('node:assert/strict')
const { exhibits } = require('../scripts/visited')

test('no halls visited yet', () => {
  assert.deepEqual(exhibits([]), [])
})

test('hall addresses have one segment', () => {
  assert.throws(() => exhibits(['/market/loom/']), /Unknown hall/)
})
