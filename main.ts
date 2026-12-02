// Entry for make.fun's "The agent builds a game from one prompt" bounty.
// The entry itself is a public post on X holding a native video; this
// program hands the post's address in by copying POST.json to the output.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });

const raw = readFileSync(new URL("./POST.json", import.meta.url), "utf8");
const post = JSON.parse(raw) as { url: string };
if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post.url)) {
  throw new Error(`POST.json does not hold an X post address: ${post.url}`);
}

writeFileSync(join(outDir, "POST.json"), raw);
console.log(`handed in the post: ${post.url}`);
