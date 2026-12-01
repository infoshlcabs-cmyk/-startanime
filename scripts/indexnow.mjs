import { readFileSync } from "node:fs";

const KEY = "8f3c2a91e7b64d05a1c8e6f04d2b7a19";
const HOST = "startanime.com";

if (process.env.INDEXNOW_PING !== "true") {
  console.log("IndexNow skipped. Set INDEXNOW_PING=true only after https://startanime.com serves this site.");
  process.exit(0);
}

const { paths } = JSON.parse(readFileSync("data/indexable-paths.json", "utf8"));
const urlList = paths.map((path) => `https://${HOST}${path}`);
try {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `https://${HOST}/${KEY}.txt`,
      urlList
    })
  });
  const text = await response.text();
  console.log(`IndexNow ${response.status} ${text.slice(0, 300)}`);
} catch (error) {
  console.log(`IndexNow request failed: ${error instanceof Error ? error.message : "unknown error"}`);
}
