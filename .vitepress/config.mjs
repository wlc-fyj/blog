import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

// https://vitepress.dev/reference/site-config
export default withMermaid(defineConfig({
  // GitHub Pages 项目页只需要仓库名路径
  base: '/blog/',
  appearance: 'force-dark',
  title: "忘了川的自动化之旅",
  description: "记录从影刀 RPA、n8n 工作流到 AI 应用落地的自动化工程实践",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '首页', link: '/' },
      { text: 'RPA 经验库', link: '/rpa/', activeMatch: '/rpa/' },
      { text: '能力矩阵', link: '/skills' },
      { text: '项目案例', link: '/projects' },
      { text: '商业交付', link: '/commercial' }
    ],

    sidebar: {
      '/rpa/': [
        {
          text: '系统化实践沉淀',
          items: [
            { text: '专题首页', link: '/rpa/' },
            { text: '核心方法论与避坑指南', link: '/rpa/methodology' },
            { text: '自动化全景架构: RPA+n8n+AI', link: '/rpa/transition' },
            { text: '商业实战复盘', link: '/rpa/notes/experience-31' },
            { text: '调试与交付清单', link: '/rpa/notes/debugging-checklist' }
          ]
        }
      ],
      '/': [
        {
          text: '个人简介',
          items: [
            { text: '关于我', link: '/about' }
          ]
        },
        {
          text: '核心能力',
          items: [
            { text: '技能栈', link: '/skills' }
          ]
        },
        {
          text: '项目经历',
          items: [
            { text: '项目总览', link: '/projects' }
          ]
        },
        {
          text: '商业交付',
          items: [
            { text: '服务案例', link: '/commercial' }
          ]
        },
        {
          text: '极客实战',
          items: [
            { text: '提效与趣味小场景', link: '/geek-scenarios' }
          ]
        }
      ]
    },

    footer: {
      message: '© 2026 忘了川的自动化之旅 | RPA · n8n · AI 应用',
      copyright: 'Built with VitePress'
    }
  }
}))
