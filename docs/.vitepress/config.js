import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Block Bomb Chevron',
  description: '3D Block Puzzle with AR Mode for iOS',
  base: '/block-bomb-chevron-site/',
  head: [
    ['link', { rel: 'icon', href: '/block-bomb-chevron-site/app-icon.png' }]
  ],
  themeConfig: {
    logo: '/app-icon.png',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Privacy Policy', link: '/privacy' },
      { text: 'Support', link: '/support' }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/designspin/block-bomb-chevron-site' }
    ],
    footer: {
      message: 'A DesignSpin Game',
      copyright: '© 2026 DesignSpin. All rights reserved.'
    }
  }
})
