import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    tailwindcss(),
    // The SSR build only produces the prerender module; images are handled
    // once, by the client build.
    !isSsrBuild &&
      ViteImageOptimizer({ jpg: { quality: 78, mozjpeg: true }, jpeg: { quality: 78, mozjpeg: true } }),
  ],
  build: isSsrBuild ? { copyPublicDir: false } : undefined,
}))
