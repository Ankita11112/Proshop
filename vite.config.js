import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // Strip console.log and debugger statements from the production build.
  esbuild: { drop: mode === 'production' ? ['console', 'debugger'] : [] },
}))
