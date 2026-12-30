import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const templatePath = path.join(distDir, "app.html");

if (!fs.existsSync(templatePath)) {
  throw new Error(`Expected built HTML at ${templatePath}`);
}

let html = fs.readFileSync(templatePath, "utf8");

// 1. Inline built CSS file(s)
html = html.replace(
  /<link[^>]+rel=["']stylesheet["'][^>]+href=["']\/?(assets\/[^"']+\.css)["'][^>]*>/gi,
  (_match, relPath) => {
    const cssPath = path.join(distDir, relPath);
    if (!fs.existsSync(cssPath)) return _match;
    const css = fs.readFileSync(cssPath, "utf8").replace(/<\/style/gi, "<\\/style");
    return `<style>${css}</style>`;
  }
);

// 2. Remove Vite's external module script and bundle React app as a classic inline IIFE script
//    so double-clicking index.html directly via file:// works in Chrome, Edge, Firefox, and Safari.
html = html.replace(/<script[^>]+type=["']module["'][^>]+src=["'][^"']+["'][^>]*><\/script>\s*/gi, "");
html = html.replace(/<link[^>]+rel=["']modulepreload["'][^>]*>\s*/gi, "");

const esbuildResult = await build({
  entryPoints: [path.join(rootDir, "src/main.tsx")],
  bundle: true,
  minify: true,
  format: "iife",
  platform: "browser",
  target: ["es2020"],
  write: false,
  jsx: "automatic",
  define: {
    "process.env.NODE_ENV": '"production"',
  },
  loader: {
    ".jpg": "dataurl",
    ".jpeg": "dataurl",
    ".png": "dataurl",
    ".svg": "dataurl",
    ".webp": "dataurl",
  },
  external: ["*.css"],
  plugins: [
    {
      name: "ignore-css-imports",
      setup(b) {
        b.onResolve({ filter: /\.css$/ }, (args) => ({
          path: args.path,
          namespace: "ignore-css",
        }));
        b.onLoad({ filter: /.*/, namespace: "ignore-css" }, () => ({
          contents: "",
          loader: "js",
        }));
      },
    },
  ],
});

const jsCode = esbuildResult.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");

// 3. Inline favicon.svg as data URI and make manifest/apple-touch-icon relative so zero file:// 404s
const faviconSvgPath = path.join(rootDir, "public/favicon.svg");
if (fs.existsSync(faviconSvgPath)) {
  const svg = fs.readFileSync(faviconSvgPath, "utf8");
  const dataUri = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
  html = html.replace(/href=["']\/favicon\.svg["']/i, `href="${dataUri}"`);
}
html = html.replace(/href=["']\/favicon\.png["']/i, 'href="./public/favicon.png"');
html = html.replace(/href=["']\/apple-touch-icon\.png["']/i, 'href="./public/apple-touch-icon.png"');
html = html.replace(/<link[^>]+rel=["']manifest["'][^>]*>\s*/i, "");

// 4. Inject classic IIFE bundle before </body>
const standaloneScript = `<script>${jsCode}</script>`;
html = html.replace("</body>", `${standaloneScript}\n  </body>`);

// Keep clean dist/index.html for Vercel/preview AND copy to root D:\Zelix ai\index.html
const distIndexPath = path.join(distDir, "index.html");
const rootIndexPath = path.join(rootDir, "index.html");
fs.writeFileSync(distIndexPath, html, "utf8");
fs.writeFileSync(rootIndexPath, html, "utf8");

// Remove temporary dist/app.html
fs.rmSync(templatePath, { force: true });

// Keep relative favicon paths clean inside dist/index.html (where favicon.png sits next to index.html)
const distHtml = html
  .replace(/href=["']\.\/public\/favicon\.png["']/g, 'href="./favicon.png"')
  .replace(/href=["']\.\/public\/apple-touch-icon\.png["']/g, 'href="./apple-touch-icon.png"');
fs.writeFileSync(distIndexPath, distHtml, "utf8");

const mb = (Buffer.byteLength(html, "utf8") / (1024 * 1024)).toFixed(2);
console.log(`Standalone bundle written to dist/index.html and index.html (${mb} MB)`);
