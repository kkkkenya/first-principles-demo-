import path from "node:path"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(["index", "maths", "physics", "chemistry", "biology", "book"].map((n) =>
        [n, path.resolve(import.meta.dirname, n === "index" ? "index.html" : `${n}/index.html`)])),
    },
  },
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
})
