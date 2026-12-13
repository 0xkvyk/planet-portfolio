import { defineConfig } from 'vite'

export default defineConfig(({ command }) => ({
  base: command === 'build'
    ? '/planet-portfolio/'
    : '/',

  devtools: {
    apply: 'serve',
  },
}))
