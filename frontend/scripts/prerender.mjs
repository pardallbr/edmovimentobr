import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");
const templatePath = path.join(distDir, "index.html");
const serverEntryPath = path.join(ssrDir, "entry-server.js");

const { render } = await import(pathToFileURL(serverEntryPath).href);
const appHtml = render();
const template = fs.readFileSync(templatePath, "utf-8");

if (!template.includes('<div id="root"></div>')) {
  throw new Error('Could not find <div id="root"></div> in dist/index.html');
}

const renderedHtml = template.replace(
  '<div id="root"></div>',
  `<div id="root">${appHtml}</div>`,
);

fs.writeFileSync(templatePath, renderedHtml, "utf-8");
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(
  `[prerender] Injected ${appHtml.length} chars of pre-rendered HTML into dist/index.html`,
);
