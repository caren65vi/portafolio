import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// La carpeta img/ se publica tal cual: img/formal.png queda en /formal.png
export default defineConfig({
  plugins: [react()],
  publicDir: 'img',
})
