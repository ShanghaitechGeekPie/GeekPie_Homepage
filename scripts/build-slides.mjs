import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import matter from "gray-matter";

const require = createRequire(import.meta.url);
const rootDir = process.cwd();
const postsDir = path.join(rootDir, "src/posts");
const outputRoot = path.join(rootDir, "public/slides");
const postTypes = ["blog", "event"];

function isLocalSlidevSource(slides) {
  if (typeof slides !== "string") return false;
  const trimmed = slides.trim();
  return (
    Boolean(trimmed) &&
    !/^(?:\/|https?:\/\/|data:|mailto:|tel:|#)/i.test(trimmed) &&
    /\.mdx?$/i.test(trimmed)
  );
}

function collectSlideEntries() {
  const entries = [];

  for (const type of postTypes) {
    const typeDir = path.join(postsDir, type);
    if (!fs.existsSync(typeDir)) continue;

    for (const dirEntry of fs.readdirSync(typeDir, { withFileTypes: true })) {
      if (!dirEntry.isDirectory()) continue;

      const slug = dirEntry.name;
      const postDir = path.join(typeDir, slug);
      const indexPath = path.join(postDir, "index.md");
      if (!fs.existsSync(indexPath)) continue;

      const { data } = matter(fs.readFileSync(indexPath, "utf8"));
      if (!isLocalSlidevSource(data.slides)) continue;

      const entryPath = path.resolve(postDir, data.slides.trim());
      if (
        !entryPath.startsWith(postDir + path.sep) ||
        !fs.existsSync(entryPath)
      ) {
        throw new Error(
          `Invalid slides path "${data.slides}" in ${type}/${slug}/index.md`,
        );
      }

      entries.push({ type, slug, entryPath });
    }
  }

  return entries;
}

function main() {
  const entries = collectSlideEntries();

  fs.rmSync(outputRoot, { recursive: true, force: true });

  if (entries.length === 0) {
    console.log("[build-slides] No local Slidev decks found.");
    return;
  }

  const slidevBin = require.resolve("@slidev/cli/bin/slidev.mjs");

  for (const { type, slug, entryPath } of entries) {
    const base = `/slides/${type}/${slug}/`;
    const outDir = path.join(outputRoot, type, slug);
    fs.mkdirSync(outDir, { recursive: true });

    console.log(`[build-slides] Building ${type}/${slug} -> ${base}`);
    const postDir = path.dirname(entryPath);
    const postNodeModules = path.join(postDir, "node_modules");
    const hadNodeModules = fs.existsSync(postNodeModules);

    try {
      execFileSync(
        process.execPath,
        [
          slidevBin,
          "build",
          entryPath,
          "--base",
          base,
          "--out",
          outDir,
          "--router-mode",
          "hash",
        ],
        { cwd: rootDir, stdio: "inherit" },
      );
    } finally {
      fs.rmSync(path.join(postNodeModules, ".slidev"), {
        recursive: true,
        force: true,
      });
      if (
        !hadNodeModules ||
        (fs.existsSync(postNodeModules) &&
          fs.readdirSync(postNodeModules).length === 0)
      ) {
        fs.rmSync(postNodeModules, { recursive: true, force: true });
      }
    }

    const postAssetsDir = path.join(postDir, "assets");
    if (fs.existsSync(postAssetsDir)) {
      const outAssetsDir = path.join(outDir, "assets");
      fs.mkdirSync(outAssetsDir, { recursive: true });
      for (const assetEntry of fs.readdirSync(postAssetsDir, {
        withFileTypes: true,
      })) {
        if (!assetEntry.isFile()) continue;
        const dst = path.join(outAssetsDir, assetEntry.name);
        if (!fs.existsSync(dst)) {
          fs.copyFileSync(path.join(postAssetsDir, assetEntry.name), dst);
        }
      }
    }

    const redirectsFile = path.join(outDir, "_redirects");
    if (fs.existsSync(redirectsFile)) {
      fs.rmSync(redirectsFile);
    }
  }
}

main();
