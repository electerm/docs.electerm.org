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
        { slug: 'install' },
        { slug: 'quick-connect' },
        { slug: 'quick-commands' },
        { slug: 'reference' }
      ],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/electerm/electerm' }],
      editLink: { baseUrl: 'https://github.com/electerm/docs.electerm.org/edit/main/' },
      customCss: ['./src/styles/site.css']
    })
  ]
})
