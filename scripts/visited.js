const fs = require('node:fs')
const path = require('node:path')

function exhibits(routes) {
  const result = new Set()
  for (const route of routes) {
    if (!/^\/[a-z0-9-]+\/$/.test(route)) throw new Error(`Unknown hall: ${route}`)
    const data = JSON.parse(fs.readFileSync(path.join('public/page-data', route, 'page-data.json'), 'utf8'))
    const chunks = JSON.parse(fs.readFileSync('public/chunk-map.json', 'utf8'))
    for (const url of chunks[data.componentChunkName].filter(name => name.endsWith('.js'))) {
      const map = JSON.parse(fs.readFileSync(path.join('public', `${url}.map`), 'utf8'))
      for (const source of map.sources) {
        const exhibit = source.match(/\bsrc\/exhibits\/[\w-]+\.js$/)
        if (exhibit) result.add(exhibit[0])
      }
    }
  }
  return [...result].sort()
}

if (require.main === module) {
  for (const file of exhibits(process.argv.slice(2))) console.log(file)
}

module.exports = { exhibits }
