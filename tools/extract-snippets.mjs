#!/usr/bin/env node
/**
 * Extracts every <!-- ux-snippet:NAME --> … <!-- /ux-snippet --> block from
 * index.html into elementor/snippets/NAME.html, ready to paste into an
 * Elementor Free "HTML" widget. index.html stays the single source of truth:
 * edit the page, then re-run this script.
 *
 *   node tools/extract-snippets.mjs
 *   node tools/extract-snippets.mjs --base=https://example.com/wp-content/uploads/uexel/
 *
 * --base rewrites "assets/img/" in the snippets to your Media Library folder.
 * No dependencies; Node 18+.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync, copyFileSync, cpSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "elementor", "snippets");
const baseArg = process.argv.find((a) => a.startsWith("--base="));
const base = baseArg ? baseArg.slice("--base=".length).replace(/\/?$/, "/") : null;

const html = readFileSync(join(root, "index.html"), "utf8");
const re = /<!--\s*ux-snippet:([a-z0-9-]+)[^>]*-->\s*\n([\s\S]*?)\n[ \t]*<!--\s*\/ux-snippet\s*-->/g;

mkdirSync(outDir, { recursive: true });
for (const f of readdirSync(outDir)) if (f.endsWith(".html")) unlinkSync(join(outDir, f));

// Remove common indentation, leaving the inside of <pre> blocks untouched.
const dedent = (s) => {
  const lines = s.split("\n");
  let inPre = false;
  const meta = lines.map((l) => {
    const startsPre = !inPre && /<pre[\s>]/.test(l);
    const pre = inPre && !startsPre; // continuation lines of a <pre>
    if (startsPre) inPre = !/<\/pre>/.test(l);
    else if (inPre && /<\/pre>/.test(l)) inPre = false;
    return { l, pre };
  });
  const pad = Math.min(...meta.filter((x) => !x.pre && x.l.trim()).map((x) => x.l.match(/^ */)[0].length));
  return meta.map((x) => (x.pre ? x.l : x.l.slice(Math.min(pad, x.l.match(/^ */)[0].length)))).join("\n");
};

const index = [];
let m;
while ((m = re.exec(html))) {
  const [, name, body] = m;
  let out = dedent(body).trimEnd() + "\n";
  if (base) out = out.replaceAll("assets/img/", base);
  const header =
    `<!-- uExel homepage · snippet "${name}"\n` +
    `     Paste into an Elementor Free HTML widget. Generated from index.html by tools/extract-snippets.mjs — do not edit here.\n` +
    (out.includes("assets/img/") ? `     Image paths are relative (assets/img/…): re-run with --base=<Media Library URL> or edit them after upload.\n` : "") +
    `-->\n`;
  writeFileSync(join(outDir, `${name}.html`), header + out);
  index.push(`${name}.html  (${Buffer.byteLength(out)} bytes)`);
}

console.log(`Wrote ${index.length} snippets to elementor/snippets/\n  ` + index.join("\n  "));

/* Assemble the WordPress plugin folder (uexel-home.php is hand-written and kept). */
const plugin = join(root, "elementor", "wp-plugin", "uexel-home");
mkdirSync(plugin, { recursive: true });
copyFileSync(join(root, "assets", "css", "uexel-home.css"), join(plugin, "uexel-home.css"));
copyFileSync(join(root, "assets", "js", "uexel-home.js"), join(plugin, "uexel-home.js"));
for (const name of ["icon-sprite", "site-header"]) {
  // The plugin rewrites assets/img/ itself, so copy the un-based version.
  const src = readFileSync(join(outDir, `${name}.html`), "utf8");
  writeFileSync(join(plugin, `${name}.html`), base ? src.replaceAll(base, "assets/img/") : src);
}
rmSync(join(plugin, "img"), { recursive: true, force: true });
cpSync(join(root, "assets", "img"), join(plugin, "img"), { recursive: true });
console.log("Assembled elementor/wp-plugin/uexel-home/ — zip that folder and upload it under Plugins → Add New → Upload.");
