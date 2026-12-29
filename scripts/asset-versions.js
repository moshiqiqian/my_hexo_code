'use strict'

const { createHash } = require('node:crypto')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')

// 只更新 Butterfly 注入的本站资源。内容未变时沿用原 URL。
hexo.extend.filter.register('before_generate', () => {
  const { inject } = hexo.theme.config
  const versioned = /"\/(css\/custom\.css|js\/(?:site-stats|footer-year)\.js)(?:\?v=[0-9a-f]+)?"/g

  for (const slot of ['head', 'bottom']) {
    inject[slot] = inject[slot].map(tag => tag.replace(versioned, (_, file) => {
      const bytes = readFileSync(join(hexo.source_dir, file))
      const version = createHash('sha256').update(bytes).digest('hex').slice(0, 12)
      return '"/' + file + '?v=' + version + '"'
    }))
  }
})
