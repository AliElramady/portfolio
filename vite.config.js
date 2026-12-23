import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// صفحتين: الرئيسية من غير أي وسيلة تواصل (لعملاء المنصات)، و/hello/ فيها اللينكات.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: { main: 'index.html', hello: 'hello/index.html' },
    },
  },
})
