import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";
import { BASE_URL, PAGES } from "./src/config/pages.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Writes training.html and chef-series.html next to index.html, each with its own
 * address, title and description. LinkedIn and the others don't run JavaScript:
 * without this they take every page for the home page, and link to it.
 */
const pageFiles = () => ({
  name: "page-files",
  apply: "build",
  enforce: "post",
  generateBundle(_, bundle) {
    const home = bundle["index.html"].source;
    for (const [route, { title, description }] of Object.entries(PAGES)) {
      const values = {
        "og:url": BASE_URL + route,
        "twitter:url": BASE_URL + route,
        "og:title": title,
        "twitter:title": title,
        description,
        "og:description": description,
        "twitter:description": description,
      };
      let html = home
        .replace(/<title>[^<]*/, () => `<title>${title}`)
        .replace(
          /(rel="canonical" href=")[^"]*/,
          (_, tag) => tag + values["og:url"],
        );
      for (const [name, value] of Object.entries(values)) {
        html = html.replace(
          new RegExp(`((?:name|property)="${name}" content=")[^"]*`),
          (_, tag) => tag + value,
        );
      }
      this.emitFile({
        type: "asset",
        fileName: `${route.slice(1)}.html`,
        source: html,
      });
    }
  },
});

// Vercel / local: "/". GitHub Pages: VITE_BASE_PATH=/nabilchabab-portfolio/
export default defineConfig({
  base: process.env.VITE_BASE_PATH || "/",
  plugins: [react(), pageFiles()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom", "react-router-dom"],
          ui: ["lucide-react"],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
});
