import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  // base 设置成你的github仓库名，格式：/你的用户名/仓库名/
  base: '/Fyj-wlc/blog/',
  title: "技术极客 | 独立开发者",
  description: "自动化与 AI 技术驱动的独立开发者，RPA专家，正在备战蓝桥杯",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '首页', link: '/' },
      { text: '关于我', link: '/about' },
      { text: '核心技能', link: '/skills' },
      { text: '项目经历', link: '/projects' },
      { text: '商业交付', link: '/commercial' }
    ],

    sidebar: [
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
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/yourusername' }
    ],
    
    footer: {
      message: '© 2026 独立开发者 | 备战蓝桥杯',
      copyright: 'Built with VitePress'
    }
  }
})
