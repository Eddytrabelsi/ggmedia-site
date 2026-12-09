// Piccolo server statico per l'anteprima locale (supporta le richieste a intervalli per il video).
const http = require("http"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "../site"), port = +process.argv[2] || 5177;
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".mp4": "video/mp4", ".svg": "image/svg+xml", ".pdf": "application/pdf" };
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(root, p); if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.stat(f, (err, st) => {
    if (err) { res.writeHead(404); return res.end("not found"); }
    const h = { "Content-Type": types[path.extname(f)] || "application/octet-stream", "Cache-Control": "no-store", "Accept-Ranges": "bytes" };
    const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || "");
    if (m) { const s = +m[1] || 0, e = m[2] ? +m[2] : st.size - 1; res.writeHead(206, { ...h, "Content-Range": `bytes ${s}-${e}/${st.size}`, "Content-Length": e - s + 1 }); fs.createReadStream(f, { start: s, end: e }).pipe(res); }
    else { res.writeHead(200, { ...h, "Content-Length": st.size }); fs.createReadStream(f).pipe(res); }
  });
}).listen(port, () => console.log("GG Media Studio preview on http://localhost:" + port));
