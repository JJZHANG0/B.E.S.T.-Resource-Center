import { defineConfig } from 'vite'

// Classic deferred scripts also work when a lecturer opens dist/index.html via file://.
export default defineConfig({
  base: './',
  build: {
    target: 'es2020',
    assetsInlineLimit: 100000,
    modulePreload: false,
    cssCodeSplit: false,
    rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } }
  },
  plugins: [{
    name: 'offline-presentation',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: html => html.replace(/<script type="module" crossorigin/g, '<script defer').replace(/rel="stylesheet" crossorigin/g, 'rel="stylesheet"')
    }
  }]
})
