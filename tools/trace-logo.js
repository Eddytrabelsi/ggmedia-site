// Traccia il logo ufficiale GG media studio (PNG su trasparente) in SVG: logo intero e solo il marchio ∞.
const path = require("path"), fs = require("fs");
const root = path.join(__dirname, "../..");
const sharp = require(path.join(root, "simas/site/node_modules/sharp"));
const potrace = require(path.join(root, "italghisa/tools/node_modules/potrace"));
const SRC = path.join(__dirname, "../originali/caricati/logo-black.webp");
const out = (f) => path.join(__dirname, "..", f);
const trace = (file) => new Promise((ok, ko) => potrace.trace(file, { threshold: 128, turdSize: 6, optTolerance: 0.25, color: "currentColor", background: "transparent" }, (e, svg) => e ? ko(e) : ok(svg)));
(async () => {
  const alpha = await sharp(SRC).ensureAlpha().extractChannel(3).negate().resize({ width: 4000 }).png().toBuffer();
  const full = await sharp(alpha).trim({ background: "#ffffff", threshold: 30 }).png().toFile(out("review/logo-bw.png"));
  console.log("full", full.width, full.height);
  // il marchio occupa circa il 27% sinistro
  await sharp(out("review/logo-bw.png")).extract({ left: 0, top: 0, width: Math.round(full.width * 0.275), height: full.height }).trim({ background: "#ffffff", threshold: 30 }).png().toFile(out("review/mark-bw.png"));
  for (const [src, dst] of [["review/logo-bw.png", "site/img/logo/logo.svg"], ["review/mark-bw.png", "site/img/logo/mark.svg"]]) {
    const svg = await trace(out(src));
    fs.writeFileSync(out(dst), svg);
    console.log(dst, svg.length, "bytes", (svg.match(/<path/g) || []).length, "paths", svg.match(/viewBox="[^"]+"|width="\d+" height="\d+"/)[0]);
  }
})();
