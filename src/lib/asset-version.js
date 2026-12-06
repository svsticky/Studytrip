import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, sep } from "node:path";

// Adds ?v=<hash of all CSS and JS> to every CSS and JS URL in the built site.
// Without it, browsers may combine a new page with an old cached stylesheet
// after a deploy. Runs last in the build, when all files are in outDir.
export function versionAssets(outDir) {
  const files = readdirSync(outDir, { recursive: true }).map((f) => f.split(sep).join("/")).sort();
  const hash = createHash("sha256");
  for (const file of files.filter((f) => /^static\/(css|js)\/.+\.(css|js)$/.test(f))) {
    hash.update(file).update("\0").update(readFileSync(join(outDir, file))).update("\0");
  }
  const query = `?v=${hash.digest("hex").slice(0, 10)}`;

  const rewrite = (file, pattern) => {
    const path = join(outDir, file);
    writeFileSync(path, readFileSync(path, "utf8").replace(pattern, (_, url) => `"${url}${query}"`));
  };
  for (const file of files) {
    if (file.endsWith(".html")) rewrite(file, /"(\/static\/(?:css|js)\/[^"?]+\.(?:css|js))"/g);
    // Imports between our own modules, e.g. from "./snow.js".
    if (/^static\/js\/.+\.js$/.test(file)) rewrite(file, /(?<=\bfrom )"(\.\/[^"?]+\.js)"/g);
  }
}
