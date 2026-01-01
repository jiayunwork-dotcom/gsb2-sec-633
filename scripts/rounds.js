const fs = require('node:fs')

for (const entry of fs.readdirSync('public', { withFileTypes: true })) {
  if (entry.isDirectory() && fs.existsSync(`public/${entry.name}/index.html`)) {
    console.log(`/${entry.name}/`)
  }
}
