export default {
  title: 'Frida',
  description: 'Code, Invest and Life Notes',

  base: '/',

  themeConfig: {
    nav: [
      { text: 'Code', link: '/code/' },
      { text: 'Invest', link: '/invest/' },
      { text: 'Life', link: '/life/' }
    ],

    sidebar: {
      '/code/': [
        {
          text: 'Code',
          items: [
            { text: 'Overview', link: '/code/' },
            { text: 'Frontend', link: '/code/frontend' },
            { text: 'Python', link: '/code/python' },
            { text: 'Projects', link: '/code/projects' }
          ]
        }
      ],

      '/invest/': [
        {
          text: 'Invest',
          items: [
            { text: 'Overview', link: '/invest/' },
            { text: 'Market', link: '/invest/market' },
            { text: 'Notes', link: '/invest/notes' }
          ]
        }
      ],

      '/life/': [
        {
          text: 'Life',
          items: [
            { text: 'Overview', link: '/life/' },
            { text: 'UK', link: '/life/uk' },
            { text: 'Fitness', link: '/life/fitness' }
          ]
        }
      ]
    },

    search: {
      provider: 'local'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/fridachen1127' }
    ],

    footer: {
      message: 'Built with VitePress.',
      copyright: 'Copyright © 2026 Frida'
    }
  }
}