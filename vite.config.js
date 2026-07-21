import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({

  plugins: [
    react()
  ],

  preview: {
    allowedHosts: [
      "graveyardshift-2.onrender.com"
    ]
  }

})