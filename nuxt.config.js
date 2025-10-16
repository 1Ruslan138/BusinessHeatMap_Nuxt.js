export default {
  ssr: false,
  devtools: { enabled: true },
  app: {
    head: {
      title: 'Smart Analytics - Бизнес-аналитика умного дома',
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { 
          rel: 'stylesheet', 
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap' 
        }
      ],
      script: [
        { 
          src: 'https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js',
          defer: true
        },
        { 
          src: 'https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.dots.min.js',
          defer: true
        },
        {
          src: 'https://cdn.tailwindcss.com'
        }
      ]
    }
  },
  css: [
    '~/assets/css/main.css'
  ]
}