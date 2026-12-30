import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sitemapPath = path.resolve(__dirname, "..", "dist", "sitemap.xml");

const HOST = "setech.pk";
const KEY = "ea9bf5673f6f48a48caf7be7b5908df5";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const sitemap = fs.readFileSync(sitemapPath, "utf8");
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

if (!urlList.length) {
  console.error("No URLs found in dist/sitemap.xml");
  process.exit(1);
}

const payload = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList };

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});

console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
console.log(`Submitted ${urlList.length} URL(s):`);
for (const u of urlList) console.log(" -", u);

if (!res.ok) {
  const body = await res.text().catch(() => "");
  if (body) console.error(body);
  process.exit(1);
}
