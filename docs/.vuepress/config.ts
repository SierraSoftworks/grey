import { defineUserConfig, PageHeader } from 'vuepress'
import { viteBundler } from "@vuepress/bundler-vite";
import { defaultTheme } from "@vuepress/theme-default";
import { path } from '@vuepress/utils'

import { registerComponentsPlugin } from '@vuepress/plugin-register-components'

function htmlDecode(input: string): string {
  return input.replace("&#39;", "'").replace("&amp;", "&").replace("&quot;", '"')
}

function fixPageHeader(header: PageHeader) {
  header.title = htmlDecode(header.title)
  header.children.forEach(child => fixPageHeader(child))
}

export default defineUserConfig({
  lang: 'en-GB',
  title: 'Grey',
  description: 'Best in class health probing for all of your production endpoints.',

  head: [
    ['meta', { name: "description", content: "Documentation for Grey, a lightweight health probing agent with native OpenTelemetry integration." }],
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ["script", {
        async: "",
        src: "https://analytics.sierrasoftworks.com/tracker.js",
        "data-api": "https://analytics.sierrasoftworks.com",
        "data-auto-capture-exceptions": "true",
    }],
  ],

  extendsPage(page, _app) {
    const fixedHeaders = page.headers || []
    fixedHeaders.forEach(header => fixPageHeader(header))
  },

  // The theme helper imports a VuePress `@temp` module, which only resolves when
  // it is bundled into the SSR build rather than loaded from node_modules.
  bundler: viteBundler({ viteOptions: { ssr: { noExternal: ['@vuepress/theme-helper'] } } }),

  theme: defaultTheme({
    logo: {
      light: 'https://cdn.sierrasoftworks.com/logos/icon.png',
      dark: 'https://cdn.sierrasoftworks.com/logos/icon_light.png',
    },

    socialLinks: [
      { icon: "github", link: "https://github.com/SierraSoftworks/grey" },
    ],

    editLink: {
      pattern: "https://github.com/SierraSoftworks/grey/edit/main/docs/:path",
      text: "Edit this page on GitHub",
    },

    nav: [
      {
        text: "Getting Started",
        link: "/guide/",
      },
      {
        text: "Targets",
        items: [
          { link: '/targets/README.md' },
          { link: '/targets/dns.md' },
          { link: '/targets/grpc.md' },
          { link: '/targets/http.md' },
          { link: '/targets/script.md' },
          { link: '/targets/tcp.md' },
          { link: '/targets/tls_cert.md' },
        ]
      },
      {
        text: "Checks",
        link: "/checks/",
      },
      {
        text: "User Interface",
        items: [
          { link: '/ui/README.md' },
          { link: '/ui/links.md' },
          { link: '/ui/incidents.md' },
        ]
      },
      {
        text: "Download",
        link: "https://github.com/SierraSoftworks/grey/releases",
        target: "_blank"
      },
      {
        text: "Report an Issue",
        link: "https://github.com/SierraSoftworks/grey/issues/new",
        target: "_blank"
      }
    ],

    sidebar: {
      '/guide/': [
        {
          text: "Getting Started",
          items: [
            { link: '/guide/README.md' },
            { link: `/guide/configuration.md` },
            { link: '/guide/clustering.md' },
            { link: '/guide/crons.md' },
            { link: '/guide/webhooks.md' },
            { link: '/guide/telemetry.md' },
            { link: '/guide/azure-msi.md' },
          ]
        }
      ],
      '/targets/': [
        {
          text: "Targets",
          items: [
            { link: '/targets/README.md' },
            { link: '/targets/dns.md' },
            { link: '/targets/grpc.md' },
            { link: '/targets/http.md' },
            { link: '/targets/script.md' },
            { link: '/targets/tcp.md' },
          ]
        }
      ],
      '/checks/': [
        {
          text: "Checks",
          items: [
            { link: '/checks/README.md' },
          ]
        }
      ],
      '/ui/': [
        {
          text: "User Interface",
          items: [
            { link: '/ui/README.md' },
            { link: '/ui/links.md' },
            { link: '/ui/incidents.md' },
          ]
        }
      ]
    }
  }),

  plugins: [
    registerComponentsPlugin({
      componentsDir: path.resolve(__dirname, './components'),
    })
  ]
})
