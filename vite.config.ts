import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Vercel + GitHub Pages uyumlu Vite ayarı
export default defineConfig({
  base: "./",
  plugins: [react()],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
