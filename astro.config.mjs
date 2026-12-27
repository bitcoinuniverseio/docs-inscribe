// Inscribe documentation: the Bitcoin creation learning environment.
//
// Static first. Every article reads and navigates without JavaScript; the
// interactive environments (planner, protocol lab, transaction lab, recovery
// navigator, practice) are hydrated per route and only when they scroll into
// view. Nothing loads from a third-party host: fonts are self-hosted through
// fontsource, media comes from this repository, and there is no analytics.
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import starlightLinksValidator from 'starlight-links-validator'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import { unified } from '@astrojs/markdown-remark'
import rehypeTableScroll from './scripts/rehype-table-scroll.mjs'

export default defineConfig({
  site: 'https://bitcoinuniverseio.github.io',
  base: '/docs-inscribe',
  trailingSlash: 'ignore',
  integrations: [
    sitemap(),
    react(),
    starlight({
      title: 'Inscribe',
      description:
        'Create Bitcoin digital artifacts with confidence: plan an inscription, compare protocols, practice safely, understand every cost, and recover when something goes wrong.',
      favicon: '/favicon.png',
      logo: { src: './src/assets/logo.webp', alt: '' },
      customCss: [
        '@fontsource-variable/inter',
        '@fontsource-variable/jetbrains-mono',
        './src/styles/tokens.css',
        './src/styles/base.css',
        './src/styles/components.css',
        './src/styles/content.css',
        './src/styles/figures.css',
      ],
      social: [
        { label: 'Discord', icon: 'discord', href: 'https://discord.gg/Tza3V9aNBx' },
        { label: 'X', icon: 'x.com', href: 'https://x.com/bitcoinunified' },
        { label: 'Telegram', icon: 'telegram', href: 'https://t.me/bitcoinunified' },
        { label: 'GitHub', icon: 'github', href: 'https://github.com/bitcoinuniverseio/docs-inscribe' },
        { label: 'Open Inscribe', icon: 'external', href: 'https://inscribe.bitcoinuniverse.io' },
      ],
      lastUpdated: true,
      pagination: true,
      credits: false,
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'What you can create', link: '/start/what-you-can-create' },
            { label: 'Plan my creation', link: '/guided/' },
            { label: 'Practice for free', link: '/practice/' },
            { label: 'What works today', link: '/start/status' },
          ],
        },
        {
          label: 'Create',
          items: [
            { label: 'First inscription', link: '/create/first-inscription' },
            { label: 'Mint a token', link: '/create/mint-a-token' },
            { label: 'What it costs', link: '/create/what-it-costs' },
            { label: 'Every page in the app', link: '/create/workspaces' },
          ],
        },
        {
          label: 'Choose',
          items: [
            { label: 'Compare protocols', link: '/labs/protocols/' },
            { label: 'Know the cost', link: '/labs/transaction-review/' },
          ],
        },
        {
          label: 'See it',
          items: [
            { label: 'Picture guides', link: '/visual-guides/' },
          ],
        },
        {
          label: 'Safety',
          items: [
            { label: 'Keep your items safe', link: '/safety/asset-safety' },
            { label: 'If an order stops', link: '/safety/order-recovery' },
            { label: 'Fix an order', link: '/recovery/navigator/' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'Live data status', link: '/reference/protocol-data-status' },
            { label: 'Words you will meet', link: '/reference/glossary' },
            { label: 'Accessibility', link: '/reference/accessibility' },
            { label: 'Speed and pictures', link: '/reference/performance-and-media' },
            { label: 'How releases are checked', link: '/reference/release-evidence' },
            { label: 'For AI tools', link: '/reference/agent-surfaces' },
          ],
        },
      ],
      components: {
        PageTitle: './src/overrides/PageTitle.astro',
        Head: './src/overrides/Head.astro',
        ThemeSelect: './src/overrides/ThemeSelect.astro',
      },
    }),
    starlightLinksValidator(),
  ],
  markdown: {
    processor: unified({ rehypePlugins: [rehypeTableScroll] }),
  },
  // A target needs the base itself: without it every old address led to a missing page.
  redirects: {
    '/start/first-inscription': '/docs-inscribe/create/first-inscription',
    '/concepts/what-it-costs': '/docs-inscribe/create/what-it-costs',
    '/concepts/asset-safety': '/docs-inscribe/safety/asset-safety',
    '/start/what-inscribe-is': '/docs-inscribe/',
    '/manage/recovery': '/docs-inscribe/safety/order-recovery',
    '/troubleshooting/common-problems': '/docs-inscribe/troubleshooting/failure-states',
    '/workspaces': '/docs-inscribe/create/workspaces',
    '/what-it-costs': '/docs-inscribe/create/what-it-costs',
    '/asset-safety': '/docs-inscribe/safety/asset-safety',
    '/protocol-data-status': '/docs-inscribe/reference/protocol-data-status',
    '/accessibility': '/docs-inscribe/reference/accessibility',
    '/performance-and-media': '/docs-inscribe/reference/performance-and-media',
    '/release-evidence': '/docs-inscribe/reference/release-evidence',
    '/social-previews': '/docs-inscribe/reference/social-previews',
    '/admin-control-center': '/docs-inscribe/start/status',
    '/reference/admin-control-center': '/docs-inscribe/start/status',
  },
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    resolve: {
      alias: {
        '@data': new URL('./src/data', import.meta.url).pathname,
        '@components': new URL('./src/components', import.meta.url).pathname,
      },
    },
  },
})
