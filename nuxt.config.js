require('dotenv').config()

export default {
  // Global page headers: https://go.nuxtjs.dev/config-head
  baseUrl: process.env.BASE_URL,
  /*
   ** Nuxt rendering mode
   ** See https://nuxtjs.org/api/configuration-mode
   */
  mode: "spa",
  /*
   ** Nuxt target
   ** See https://nuxtjs.org/api/configuration-target
   */
  target: "server",
  /*
   ** Headers of the page
   ** See https://nuxtjs.org/api/configuration-head
   */
  head: {
    title: process.env.npm_package_name || "",
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        hid: "description",
        name: "description",
        content: process.env.npm_package_description || ""
      }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/walky.ico' },
      {
        rel: "stylesheet",
        href:"https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap",
      }
    ]
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: ["~/assets/sass/globals.sass"],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    {src: "~/plugins/pretty-checkbox", ssr: false},
    {src: "~/plugins/tangram", ssr: false},
    { src: "~/plugins/vue2-leaflet-markercluster.js", mode: "client"},
    { src: "~/plugins/apexcharts", ssr: false },
    { src: "~plugins/vue-slider-component.js", ssr: false },
    { src: "~/plugins/leaflet-draw.js", ssr: false }
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
  ],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/bootstrap
    'bootstrap-vue/nuxt',
    'nuxt-leaflet',
    '@nuxtjs/axios',
    '@nuxtjs/auth-next',
  ],

  axios: {
    baseURL: process.env.BASE_URL,
    headers: {
      common: {
        Accept: 'application/json, text/plain, */*'
      }
    }
    //https: true,
    //baseURL: "http://127.0.0.1:8000/"
  },

  /*
  ORIGINAL
  auth: {
    redirect: {
      logout: '/',
      home: '/',
    },
    strategies: {
      local: {
        token: {
          property: 'access',
          global: true,
          bearer: true,
          maxAge: 18000,
        },
        user: false,
        // `propertyName` in endpoint was depreacted
        endpoints: {
          login: { url: 'api/loginweb/', method: 'post' },
          logout: {url: 'api/logout/', method: 'post'},
          user: { url: 'usercontext/?username=', method: 'get' },
        },
      }
    }
  },*/
  auth:{
    strategies:{
      local: {
        scheme: 'refresh',
        redirect: {         
          logout: '/',
          home: '/'
        },
        token: {
          property: 'access',
          global: true,
          bearer: true,
          maxAge: 18000,
        },
        refreshToken:{
          property: 'refresh',
          data: 'refresh',
          maxAge: 60 * 60 * 24 * 30
        },
        user: false,     
        endpoints: {
            login: { url: 'api/loginweb/', method: 'post' },
            refresh: {url: 'api/token/refresh/',method: 'post'},
            user: { url: 'usercontext/?username=', method: 'get' },
            //logout: {url: 'api/logout/', method: 'post'}
            logout: false,  
        },            
        clientId: false,
        grantType: false,
        autoLogout: false,
        watchLoggedIn: true,  
       
      }
    }
  }, 
  
  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    extend(config, ctx) {
      config.module.rules.push({
        test: /\.ya?ml$/,
        use: 'js-yaml-loader',
      })
    }
  }
}
