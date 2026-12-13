import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), tailwindcss()],
    server: env.API_PROXY_TARGET ? { proxy: { '/api': { target: env.API_PROXY_TARGET, changeOrigin: true } } } : undefined,
  }
})
