import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Change '/todo-app/' to match your GitHub repo name
export default defineConfig({
  plugins: [react()],
  base: '/claude-todo/',
})
