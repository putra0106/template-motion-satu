import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import commonjs from "vite-plugin-commonjs";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // 'countdown' adalah package CommonJS lama (UMD) yang gagal dikenali
    // otomatis oleh bundler Rolldown bawaan Vite 8 saat production build.
    // Plugin ini mengonversinya jadi ESM sebelum di-bundle.
    commonjs({
      filter: (id) => id.includes("node_modules/countdown"),
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
