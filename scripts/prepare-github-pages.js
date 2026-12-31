const fs = require("fs");
const path = require("path");

const dist = path.join(__dirname, "..", "dist", "slice-craft");
const pages = path.join(__dirname, "..", "src", "pages");
const redirectHtml = fs.readFileSync(path.join(pages, "redirect.html"), "utf8");

function writeFile(relativePath, contents) {
  const target = path.join(dist, relativePath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, contents);
}

if (!fs.existsSync(path.join(dist, "index.html"))) {
  throw new Error("Production build output is missing dist/slice-craft/index.html");
}

writeFile("404.html", fs.readFileSync(path.join(pages, "404.html")));
writeFile("CNAME", fs.readFileSync(path.join(pages, "CNAME")));
writeFile("robots.txt", fs.readFileSync(path.join(pages, "robots.txt")));
writeFile("sitemap.xml", fs.readFileSync(path.join(pages, "sitemap.xml")));
writeFile(".nojekyll", "");

["home/index.html", "blog/index.html", "blog/finishing/index.html"].forEach(function (relativePath) {
  writeFile(relativePath, redirectHtml);
});

console.log("Prepared GitHub Pages files in dist/slice-craft");
