// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },
  
  css: ['~/assets/css/main.css'],

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts'
  ],

  googleFonts: {
    families: {
      'Crimson Text': [400, 600, 700],
      'Noto Serif': [400, 600, 700],
      'Inter': [400, 500, 600],
      'Merriweather': [300, 400, 700],
      'Dancing Script': [400, 700]
    },
    display: 'swap',
    preload: true
  },

  app: {
    head: {
      titleTemplate: '%s - Mì Gạo Bác Lê',
      title: 'Hương Vị Làng Nghề Truyền Thống',
      htmlAttrs: {
        lang: 'vi'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { 
          name: 'description', 
          content: 'Mì gạo thủ công từ làng nghề truyền thống Việt Nam. Làm bằng tay, phơi nắng tự nhiên, giữ trọn hương vị, không chất bảo quản.' 
        },
        { name: 'keywords', content: 'mì gạo, bún khô, làng nghề, thủ công, thực phẩm sạch, đặc sản quê, noodle, craft village' },
        { name: 'robots', content: 'index, follow' },
        
        // Open Graph / Facebook
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://migaoque.vn/' },
        { property: 'og:title', content: 'Mì Gạo Bác Lê - Hương Vị Làng Nghề Truyền Thống' },
        { property: 'og:description', content: 'Mì gạo sạch, làm thủ công từ gạo Khang Dân nguyên chất. Giữ gìn tinh hoa làng nghề Việt.' },
        { property: 'og:image', content: '/images/hero.png' },

        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Mì Gạo Bác Lê - Tinh Hoa Làng Nghề' },
        { name: 'twitter:description', content: 'Mì gạo sạch, làm thủ công, phơi nắng tự nhiên.' },
        { name: 'twitter:image', content: '/images/hero.png' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'canonical', href: 'https://migaoque.vn/' }
      ]
    }
  },

  // Fix for CSS loss on reload (FOUC)
  features: {
    inlineStyles: false
  }
})
