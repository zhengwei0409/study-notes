import { readFileSync, readdirSync } from 'node:fs'
import { defineConfig, type DefaultTheme } from 'vitepress'

const root = new URL('../', import.meta.url)
const order = new Intl.Collator('en', { numeric: true })

function filePage(folder: string, file: string): DefaultTheme.SidebarItem {
  const source = readFileSync(new URL(`${folder}/${encodeURIComponent(file)}`, root), 'utf8')
  const name = file.replace(/\.md$/i, '')
  const heading = source.match(/^#\s+(.+)$/m)?.[1]
  const text = heading?.replace(/<!--\s*review(?::[\w.-]+)?\s*-->\s*$/, '').replace(/\*\*|\x60/g, '').trim() || name
  return { text, link: '/' + folder + '/' + encodeURI(name) }
}

function sidebarPages(folder: string, first: string[] = []): DefaultTheme.SidebarItem[] {
  return readdirSync(new URL(`${folder}/`, root), { withFileTypes: true })
    .filter(entry => entry.isFile() ? entry.name.endsWith('.md') : /^day-\d+$/.test(entry.name))
    .sort((a, b) => {
      const rank = (name: string) => first.includes(name) ? first.indexOf(name) : first.length
      return rank(a.name) - rank(b.name) || order.compare(a.name, b.name)
    })
    .map(entry => {
      if (entry.isFile()) return filePage(folder, entry.name)
      return {
        text: 'Day ' + Number(entry.name.slice(4)),
        collapsed: true,
        items: sidebarPages(`${folder}/${entry.name}`)
      }
    })
}

const networkingFolder = 'computer-networking'
const networkingPages = sidebarPages(networkingFolder).sort((a, b) => order.compare(
  (a.text || '').replace(/^Chapter\s*/i, 'Chapter '),
  (b.text || '').replace(/^Chapter\s*/i, 'Chapter ')
))
const introductoryPages = ['About Authors.md', 'Preface.md'].map(file => filePage(networkingFolder, file))
const introLinks = new Set(introductoryPages.map(item => item.link))
const javaBasics = sidebarPages('java-fullstack-python-agent/java-basics')
const javaWeb = sidebarPages('java-fullstack-python-agent/java-web')
const javaStart = javaBasics.find(item => item.items?.length)?.items?.[0].link

export default defineConfig({
  title: 'Study Notes',
  description: 'Java、计算机网络与 LeetCode 学习笔记',
  base: '/study-notes/',
  lang: 'zh-CN',
  ignoreDeadLinks: 'localhostLinks',
  markdown: {
    math: true,
    languageAlias: { mysql: 'sql', '.properties': 'properties' },
    config(md) {
      const fence = md.renderer.rules.fence!
      md.renderer.rules.fence = (tokens, index, ...args) => {
        const token = tokens[index]
        if (token.info.trim() !== 'mermaid') return fence(tokens, index, ...args)
        const source = md.utils.escapeHtml(JSON.stringify(token.content.trim()))
        return `<MermaidDiagram :source="${source}" />\n`
      }

      // Keep Typora's numeric links in the source, but use VitePress IDs on the site.
      md.core.ruler.push('blind150_contents', state => {
        if (state.env.relativePath !== 'leetcode/Blind150.md') return
        const headings = new Map()
        state.tokens.forEach((token, i) => {
          if (token.type !== 'heading_open' || token.tag !== 'h2') return
          const id = token.attrGet('id')
          if (id) headings.set(id, state.tokens[i + 1])
        })
        const aliases = new Set<string>()
        for (const token of state.tokens) {
          for (const link of token.children ?? []) {
            if (link.type !== 'link_open') continue
            const href = link.attrGet('href') ?? ''
            if (!/^#\d+-[a-z0-9-]+$/.test(href)) continue
            const id = '_' + href.slice(1).replace(/-+/g, '-')
            const heading = headings.get(id)
            if (!heading) continue
            link.attrSet('href', '#' + id)
            // Old bookmarks still land on the same heading.
            if (aliases.has(href)) continue
            aliases.add(href)
            const alias = new state.Token('html_inline', '', 0)
            alias.content = `<span id="${href.slice(1)}" aria-hidden="true" style="scroll-margin-top: 120px"></span>`
            heading.children.unshift(alias)
          }
        }
      })

      // Typora accepts TeX delimiters in addition to Markdown's dollar signs.
      md.inline.ruler.before('escape', 'typora_inline_math', (state, silent) => {
        const start = state.pos + 2
        if (!state.src.startsWith('\\(', state.pos)) return false
        const end = state.src.indexOf('\\)', start)
        if (end <= start || end + 2 > state.posMax) return false
        if (!silent) state.push('math_inline', 'math', 0).content = state.src.slice(start, end)
        state.pos = end + 2
        return true
      })
      md.block.ruler.before('paragraph', 'typora_display_math', (state, start, end, silent) => {
        const first = state.bMarks[start] + state.tShift[start]
        if (!state.src.startsWith('\\[', first)) return false
        for (let line = start; line < end; line++) {
          if (state.sCount[line] < state.blkIndent && !state.isEmpty(line)) break
          const last = state.src.slice(state.bMarks[line], state.eMarks[line]).trimEnd()
          if (!last.endsWith('\\]')) continue
          if (silent) return true
          const content = state.getLines(start, line + 1, state.blkIndent, false).trim()
          const token = state.push('math_block', 'math', 0)
          token.content = content.slice(2, -2).trim()
          token.map = [start, line + 1]
          state.line = line + 1
          return true
        }
        return false
      }, { alt: ['paragraph'] })

      // Treat unquoted Java type arguments and Maven example tags as text.
      md.inline.ruler.before('html_inline', 'generic_type_argument', (state, silent) => {
        if (state.src[state.pos] !== '<') return false
        const tag = /^<(?:[A-Z][\w.$]*|resources|includes|excludes)>/.exec(state.src.slice(state.pos))
        if (!tag || state.pos + tag[0].length > state.posMax) return false
        if (!silent) state.pending += tag[0]
        state.pos += tag[0].length
        return true
      })
    },
    image: { lazyLoad: true }
  },
  themeConfig: {
    nav: [
      { text: 'Revision', link: '/revision' },
      { text: 'Java', link: javaStart || '/' },
      { text: 'Spring', link: '/spring-start-here-notes/Foreword' },
      { text: 'Computer Networking', link: introductoryPages[1].link },
      { text: 'Blind 150', link: '/leetcode/Blind150' }
    ],
    sidebar: {
      '/spring-start-here-notes/': [
        {
          text: 'Spring Start Here',
          items: sidebarPages('spring-start-here-notes', [
            'Foreword.md', 'Preface.md', 'AboutThisBook.md', 'AboutTheAuthor.md'
          ])
        }
      ],
      '/computer-networking/': [
        { text: 'Computer Networking', items: [
          ...introductoryPages,
          ...networkingPages.filter(item => !introLinks.has(item.link))
        ] }
      ],
      '/java-fullstack-python-agent/': [
        { text: 'Java 基础', items: javaBasics },
        { text: 'JavaWeb', items: javaWeb }
      ],
      '/leetcode/': [
        { text: 'LeetCode', items: sidebarPages('leetcode') }
      ]
    },
    search: { provider: 'local' },
    outline: { level: [2, 4], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/zhengwei0409/study-notes' }]
  }
})
