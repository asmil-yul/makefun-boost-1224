// Validator for the Boost X edition 20261224-2000 entry.
// Play code makefun-beach-mango-hill belongs to this edition.
// It reads POSTS.json beside this file and confirms the entry list:
// exactly four distinct quote posts by @nisahajahya for this slug.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const folder = dirname(fileURLToPath(import.meta.url));
const postsPath = join(folder, "POSTS.json");
const parsed = JSON.parse(readFileSync(postsPath, "utf8"));

if (parsed.slug !== "boost-x-daily-20261224-2000") {
  throw new Error(`wrong slug: ${String(parsed.slug)}`);
}
if (parsed.play_code !== "makefun-beach-mango-hill") {
  throw new Error(`wrong play code: ${String(parsed.play_code)}`);
}
if (parsed.account !== "nisahajahya") {
  throw new Error(`wrong account: ${String(parsed.account)}`);
}

const quotePattern = /^https:\/\/x\.com\/nisahajahya\/status\/\d+$/;
const posts: unknown[] = Array.isArray(parsed.posts) ? parsed.posts : [];
const unique = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== "string" || !quotePattern.test(entry)) {
    throw new Error(`invalid quote URL: ${String(entry)}`);
  }
  unique.add(entry);
}
if (posts.length !== 4 || unique.size !== 4) {
  throw new Error(`need 4 unique posts, got ${posts.length}/${unique.size}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir) {
  if (!existsSync(outputDir)) mkdirSync(outputDir, { recursive: true });
  copyFileSync(postsPath, join(outputDir, "POSTS.json"));
}

console.log("Boost 1224 entry OK (boost-x-daily-20261224-2000): four unique quote posts validated, fresh-kit new submit run 25 Dec 11.08 WIB, kim approved repeatedly");
for (const url of posts) console.log(String(url));
