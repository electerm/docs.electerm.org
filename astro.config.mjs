import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'

export default defineConfig({
  site: 'https://docs.electerm.org',
  integrations: [
    starlight({
      title: { en: 'Docs', 'zh-CN': '文档' },
      components: {
        Hero: './src/components/Hero.astro',
        SiteTitle: './src/components/SiteTitle.astro',
        Footer: './src/components/Footer.astro'
      },
      head: [
        {
          tag: 'script',
          attrs: { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-LCY5SM7M8J' }
        },
        {
          tag: 'script',
          content: `window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'G-LCY5SM7M8J');`
        }
      ],
      favicon: 'https://electerm.org/favicon.ico',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        'zh-cn': { label: '简体中文', lang: 'zh-CN' }
      },
      sidebar: [
        {
          label: 'Start here',
          translations: { 'zh-CN': '开始使用' },
          items: ['about', 'overview', 'editions', 'install', 'quick-connect']
        },
        {
          label: 'Connect to a system',
          translations: { 'zh-CN': '连接主机与设备' },
          items: ['bookmarks', 'ssh-auth', 'ssh-network', 'electerm-remote', 'desktops', 'consoles', 'launch']
        },
        {
          label: 'Daily work',
          translations: { 'zh-CN': '日常操作' },
          items: ['terminal', 'files', 'workspaces', 'monitor', 'quick-commands', 'automation']
        },
        {
          label: 'AI chat and agent',
          translations: { 'zh-CN': 'AI 聊天与智能体' },
          items: ['ai', 'ai-setup', 'ai-agent', 'ai-create']
        },
        {
          label: 'Customize and extend',
          translations: { 'zh-CN': '定制与扩展' },
          items: ['appearance', 'extensions']
        },
        {
          label: 'Sync, recovery and project',
          translations: { 'zh-CN': '同步、恢复与项目' },
          items: ['sync', 'recovery', 'troubleshooting', 'privacy', 'reference', 'sponsors']
        }
      ],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/electerm/electerm' }],
      editLink: { baseUrl: 'https://github.com/electerm/docs.electerm.org/edit/main/' },
      customCss: ['./src/styles/site.css']
    })
  ]
})
