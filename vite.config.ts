import fs from "node:fs";
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

function serveAppHtmlInDev() {
  return {
    name: "serve-app-html-in-dev",
    configureServer(server: { middlewares: { use: (fn: (req: { url?: string }, res: unknown, next: () => void) => void) => void } }) {
      server.middlewares.use((req, _res, next) => {
        if (req.url && (req.url === "/" || req.url.startsWith("/?"))) {
          req.url = "/app.html";
        }
        next();
      });
    },
    configurePreviewServer(server: { middlewares: { use: (fn: (req: { url?: string }, res: unknown, next: () => void) => void) => void } }) {
      server.middlewares.use((req, _res, next) => {
        if (req.url && !req.url.includes(".") && !req.url.startsWith("/@")) {
          req.url = "/index.html";
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), serveAppHtmlInDev()],
  build: {
    rollupOptions: {
      input: path.resolve(__dirname, "app.html"),
    },
  },
});
