// loads every route module, as a framework build does
const fs = require("fs"), path = require("path");
function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : p.endsWith(".js") && require("./" + p); } }
walk("app"); console.log("build done");
