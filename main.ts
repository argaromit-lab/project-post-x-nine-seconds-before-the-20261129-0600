import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repository = dirname(fileURLToPath(import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postFile = join(repository, "POST.json");

const post = JSON.parse(readFileSync(postFile, "utf8")) as { url?: unknown };
if (typeof post.url !== "string" || !/^https?:\/\/(?:www\.)?(?:x|twitter)\.com\/[^/]+\/status\/\d+$/.test(post.url)) {
  throw new Error("POST.json must contain a public X status URL");
}

mkdirSync(output, { recursive: true });
copyFileSync(postFile, join(output, "POST.json"));
