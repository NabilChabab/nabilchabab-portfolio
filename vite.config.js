import { createServer, defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { BASE_URL, PAGES, postPage, projectPage } from "./src/config/pages.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const escapeHtml = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");

const alias = { "@": path.resolve(__dirname, "./src") };

/** The pages of the site that can be shared: address -> title, description, image. */
const readPages = async () => {
  // projects.js and series.js import images, so only Vite can read them
  const server = await createServer({
    configFile: false,
    logLevel: "error",
    appType: "custom",
    resolve: { alias },
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    const { projects } = await server.ssrLoadModule("/src/config/projects.js");
    const { posts } = await server.ssrLoadModule("/src/config/series.js");
    const pages = { ...PAGES };
    for (const project of projects) {
      pages[`/projects/${project.slug}`] = {
        ...projectPage(project),
        image: project.slug,
      };
    }
    for (const post of posts) {
      pages[`/chef-series/${post.slug}`] = {
        ...postPage(post),
        image: post.slug,
      };
    }
    return pages;
  } finally {
    await server.close();
  }
};

/**
 * Writes training.html, projects/brimscore.html... next to index.html, each with
 * its own address, title, description and image (public/og, 1200 x 630).
 * LinkedIn and the others don't run JavaScript: without this they take every page
 * for the home page, and link to it.
 */
const pageFiles = () => ({
  name: "page-files",
  apply: "build",
  enforce: "post",
  async generateBundle(_, bundle) {
    const home = bundle["index.html"].source;
    const pages = await readPages();
    for (const [route, { title, description, image }] of Object.entries(
      pages,
    )) {
      const values = {
        "og:url": BASE_URL + route,
        "twitter:url": BASE_URL + route,
        "og:title": title,
        "twitter:title": title,
        description,
        "og:description": description,
        "twitter:description": description,
      };
      if (image) {
        const file = `public/og/${image}.jpg`;
        if (!fs.existsSync(path.resolve(__dirname, file))) {
          this.error(`${file} is missing: the share image of ${route}`);
        }
        values["og:image"] = `${BASE_URL}/og/${image}.jpg`;
        values["twitter:image"] = values["og:image"];
        values["og:image:alt"] = title;
      }
      let html = home
        .replace(/<title>[^<]*/, () => `<title>${escapeHtml(title)}`)
        .replace(
          /(rel="canonical" href=")[^"]*/,
          (_, tag) => tag + values["og:url"],
        );
      for (const [name, value] of Object.entries(values)) {
        html = html.replace(
          new RegExp(`((?:name|property)="${name}" content=")[^"]*`),
          (_, tag) => tag + escapeHtml(value),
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
    alias,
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
