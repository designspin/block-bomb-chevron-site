import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Block Bomb Chevron',
  description: '3D Block Puzzle with AR Mode for iOS',
  base: '/block-bomb-chevron-site/',
  head: [
    ['link', { rel: 'icon', href: '/block-bomb-chevron-site/app-icon.png' }],
    ['meta', { name: 'theme-color', content: '#060818' }],
    ['meta', { property: 'og:title', content: 'Block Bomb Chevron' }],
    ['meta', { property: 'og:description', content: '3D Block Puzzle with AR Mode for iOS' }],
    ['meta', { property: 'og:image', content: '/block-bomb-chevron-site/app-icon.png' }]
  ],
  appearance: true,
  themeConfig: {
    logo: '/app-icon.png',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Privacy Policy', link: '/privacy' },
      { text: 'Support', link: '/support' }
    ],
    footer: {
      message: 'A DesignSpin Game',
      copyright: '© 2026 DesignSpin. All rights reserved.'
    }
  }
})
