import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // Target modern browsers for smaller output
    target: 'es2015',
    // Inline small assets as base64
    assetsInlineLimit: 4096,
    // Use CSS code splitting
    cssCodeSplit: true,
    // Enable minification — esbuild is built into Vite, no extra install needed
    minify: 'esbuild',
    esbuildOptions: {
      drop: ['console', 'debugger'],
    },
    rollupOptions: {
      output: {
        // Aggressive manual chunk splitting so each page is loaded separately
        manualChunks: {
          // React core — cached aggressively by browser
          'vendor-react': ['react', 'react-dom'],
          // Router — separate chunk
          'vendor-router': ['react-router-dom'],
          // Iconify — large library, isolated
          'vendor-icons': ['@iconify/react'],
        },
        // Predictable asset filenames with hash for cache-busting
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    },
    // Increase warning limit to avoid noise
    chunkSizeWarningLimit: 1000,
  },
  // Optimize dependencies pre-bundling
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', '@iconify/react'],
  },
})
