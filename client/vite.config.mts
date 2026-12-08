import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

function _resolve(dir: string) {
  return fileURLToPath(new URL(dir, import.meta.url));
}

export default defineConfig({
  resolve: {
    alias: {
      '@': _resolve('src'),
      '@assets': _resolve('src/assets'),
      '@comps': _resolve('src/components'),
      '@utils': _resolve('src/utils'),
      '@router': _resolve('src/router'),
      '@store': _resolve('src/store'),
    }
  },
  envPrefix: ['VITE_', 'VUE_APP_'],
  plugins: [vue()],
  test: { globals: true, environment: 'jsdom' }
})