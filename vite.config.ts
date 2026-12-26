import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: [
        'index.html',
        'about/index.html',
        'research/index.html',
        'research/cidr-ddi/index.html',
        'research/cidr-ddi/idea/index.html',
        'research/cidr-ddi/notes/index.html',
        'projects/index.html',
        'interests/index.html',
      ],
    },
  },
})
