// Hand-over courier for the Boost X entry.
//
// The real work of this entry lives on X itself: a handful of quote
// posts written for make.fun's bounty. This little program is just the
// delivery step — it picks up the POSTS.json manifest that lists those
// posts, sanity-checks its shape, and drops an untouched copy into the
// output folder so the graders can pick it up from a known place.
//
// The copy is deliberately byte-for-byte: no reformatting, no key
// reordering, nothing that could make two runs disagree.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Where the entry's files live and where the results belong. The
// harness tells us through the environment; the fallbacks match the
// sandbox layout used when no environment is provided.
function inputDir(): string {
  return process.env.MAKEFUN_BOT_DIR ?? "/bot";
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// Pull the post addresses out of the parsed manifest, or return a
// human-readable complaint explaining why the manifest is unusable.
function extractPosts(parsed: unknown): string[] | string {
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return "POSTS.json must hold a JSON object at the top level";
  }
  const list = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(list)) {
    return 'POSTS.json is missing its "posts" array';
  }
  if (list.length < 1 || list.length > 4) {
    return `expected between 1 and 4 posts, found ${list.length}`;
  }
  for (const item of list) {
    if (typeof item !== "string" || !item.startsWith("https://")) {
      return "every post must be given as an https:// address string";
    }
  }
  return list as string[];
}

async function run(): Promise<void> {
  const sourcePath = join(inputDir(), "POSTS.json");

  let raw: Buffer;
  try {
    raw = await readFile(sourcePath);
  } catch (err) {
    console.error(`could not read ${sourcePath}: ${(err as Error).message}`);
    process.exit(1);
  }

  let manifest: unknown;
  try {
    manifest = JSON.parse(raw.toString("utf8"));
  } catch (err) {
    console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
    process.exit(1);
  }

  const checked = extractPosts(manifest);
  if (typeof checked === "string") {
    console.error(`invalid POSTS.json: ${checked}`);
    process.exit(1);
  }

  const targetDir = outputDir();
  await mkdir(targetDir, { recursive: true });
  await writeFile(join(targetDir, "POSTS.json"), raw);

  console.log(`handed over ${checked.length} post(s) to ${targetDir}`);
}

run().catch((err: Error) => {
  console.error(`hand-over failed: ${err.message}`);
  process.exit(1);
});
