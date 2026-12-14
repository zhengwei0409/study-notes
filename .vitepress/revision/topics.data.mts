import { createContentLoader, createMarkdownRenderer } from 'vitepress'

const names = {
  'spring-start-here-notes': 'Spring Start Here',
  'computer-networking': 'Computer Networking',
  'java-fullstack-python-agent': 'Java',
  leetcode: 'LeetCode'
}

export default createContentLoader('**/*.md', {
  includeSrc: true,
  async transform(pages) {
    const config = global.VITEPRESS_CONFIG
    const md = await createMarkdownRenderer(config.srcDir, config.markdown, config.site.base)
    const topics = []
    const ids = new Set()
    for (const { src, url } of pages) {
      if (url === '/revision.html' || url === '/') continue
      const tokens = md.parse(src, { path: url, relativePath: url.slice(1) })
      const folder = url.split('/')[1]
      const subject = names[folder] || (url.includes('/', 1) ? folder : 'Notes')
      const path = []
      tokens.forEach((token, i) => {
        if (token.type !== 'heading_open' || token.level !== 0) return
        const anchor = token.attrGet('id')
        if (!anchor) return
        const raw = tokens[i+1].content
        const tag = raw.match(/\s*<!--\s*review(?::([\w.-]+))?\s*-->\s*$/)
        const title = raw.slice(0, tag?.index ?? raw.length)
          .replace(/!?\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\*\*|`/g,'').trim()
        if (!title) return
        const level = Number(token.tag[1])
        path.length = level - 1
        const context = path.filter(Boolean).at(-1) || url.split('/').pop().replace(/\.html$/, '')
        path.push(title)
        const href = url.split('/').map(encodeURIComponent).join('/') + '#' + encodeURIComponent(anchor)
        const id = tag?.[1] ? 'id:' + tag[1] : href
        if (ids.has(id)) throw new Error('Duplicate review ID: ' + id + ' in ' + url)
        ids.add(id)
        topics.push({ id, href, subject, title, context, tagged: !!tag })
      })
    }
    return topics
  }
})
