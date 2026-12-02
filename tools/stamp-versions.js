// Adds a content-based version code to the CSS/JS links in every page
// (css/style.css?v=1a2b3c4d), so browsers fetch fresh files right after an update
// instead of reusing a saved copy for up to 10 minutes.
// Run before pushing:  node tools/stamp-versions.js
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const root = path.join(__dirname, "..");
const assets = ["css/style.css", "js/config.js", "js/main.js"];
const ver = {};
for (const a of assets) ver[a] = crypto.createHash("md5").update(fs.readFileSync(path.join(root, a))).digest("hex").slice(0, 8);
for (const page of fs.readdirSync(root).filter(f => f.endsWith(".html"))) {
  const p = path.join(root, page);
  let s = fs.readFileSync(p, "utf8");
  for (const a of assets) {
    const re = new RegExp('((?:href|src)=")' + a.replace(/[.\/]/g, m => "\\" + m) + '(\\?v=[a-f0-9]+)?"', "g");
    s = s.replace(re, `$1${a}?v=${ver[a]}"`);
  }
  fs.writeFileSync(p, s);
}
console.log("stamped", ver);
