const fs = require("fs");
const path = require("path");

const target = path.join(
  __dirname,
  "..",
  "node_modules",
  "webpack-dev-middleware",
  "lib",
  "util.js"
);

if (!fs.existsSync(target)) {
  process.exit(0);
}

const source = fs.readFileSync(target, "utf8");
const unsafe = "if (req.headers.range) {";
const safe = "if (req.headers && req.headers.range) {";

if (source.includes(safe)) {
  process.exit(0);
}

if (!source.includes(unsafe)) {
  throw new Error("Could not patch webpack-dev-middleware range handling");
}

fs.writeFileSync(target, source.replace(unsafe, safe));
