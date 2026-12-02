import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'

export default defineConfig({
  site: 'https://docs.electerm.org',
  integrations: [
    starlight({
      title: { en: 'Docs', 'zh-CN': '文档' },
      components: { SiteTitle: './src/components/SiteTitle.astro' },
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
          items: ['overview', 'editions', 'install', 'quick-connect']
        },
        {
          label: 'Connect to a system',
          translations: { 'zh-CN': '连接主机与设备' },
          items: ['bookmarks', 'ssh-auth', 'ssh-network', 'desktops', 'consoles', 'launch']
        },
        {
          label: 'Daily work',
          translations: { 'zh-CN': '日常操作' },
          items: ['terminal', 'files', 'workspaces', 'quick-commands', 'automation']
        },
        {
          label: 'Customize and extend',
          translations: { 'zh-CN': '定制与扩展' },
          items: ['appearance', 'ai', 'extensions']
        },
        {
          label: 'Sync, recovery and help',
          translations: { 'zh-CN': '同步、恢复与帮助' },
          items: ['sync', 'recovery', 'reference']
        }
      ],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/electerm/electerm' }],
      editLink: { baseUrl: 'https://github.com/electerm/docs.electerm.org/edit/main/' },
      customCss: ['./src/styles/site.css']
    })
  ]
})
