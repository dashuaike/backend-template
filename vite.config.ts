import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      // Ensure @ant-design/icons-svg resolves (pnpm may not hoist it next to @ant-design/icons)
      '@ant-design/icons-svg': path.resolve(__dirname, 'node_modules/@ant-design/icons-svg'),
    },
    dedupe: ['react', 'react-dom', 'react/jsx-runtime'],
  },
  optimizeDeps: {
    include: [
      'antd',
      '@ant-design/icons',
      '@ant-design/icons-svg',
      'react-i18next',
      'i18next',
      'react-activation',
    ],
  },
  build: {
    commonjsOptions: {
      include: [/node_modules/],
    },
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('@ant-design/icons')) return 'ant-icons'
        },
      },
    },
  },
  ssr: {
    noExternal: ['@ant-design/icons', '@ant-design/icons-svg'],
  },
})
