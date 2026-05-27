import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Uncomment the line below ONLY if deploying to a subfolder, e.g. yourdomain.com/prajna/
  // base: '/prajna/',
})
