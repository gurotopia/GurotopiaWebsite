import { defineConfig } from 'vite'
import fumadocsMdx from 'fumadocs-mdx/vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { cloudflare } from '@cloudflare/vite-plugin'

import * as sourceConfig from './source.config.ts'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    fumadocsMdx(sourceConfig),
    cloudflare({ viteEnvironment: { name: 'ssr' } }),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
  ],
})

export default config
