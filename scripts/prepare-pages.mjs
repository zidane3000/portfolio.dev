import { access, copyFile, readFile, writeFile } from "node:fs/promises";

// Keep Next's asset directory intact when GitHub Pages serves this export.
await access("out/files/Zidane-Benlamlih.pdf");
await writeFile("out/.nojekyll", "");
// Pages derives response types from extensions, including the share image.
await copyFile("out/opengraph-image", "out/opengraph-image.png");
for (const name of ["index.html", "404.html"]) {
  const html = await readFile("out/" + name, "utf8");
  await writeFile("out/" + name, html.replaceAll("/opengraph-image?", "/opengraph-image.png?"));
}
