import { visit } from "unist-util-visit";
import type { Image, Link, Root } from "mdast";
import { resolvePostAssetUrl } from "./post-meta";

function rewriteUrl(
  url: string,
  type: string,
  slug: string,
  prefix: string,
): string {
  const resolved = resolvePostAssetUrl(url, type, slug);
  if (resolved.startsWith(`/posts/${type}/${slug}/`) && prefix) {
    return `${prefix}${resolved}`;
  }
  return resolved;
}

export function remarkRewriteAssets(
  type: string,
  slug: string,
  baseUrl: string = "",
) {
  const prefix = baseUrl.replace(/\/$/, "");
  return () => (tree: Root) => {
    // Rewrite Images
    visit(tree, "image", (node: Image) => {
      node.url = rewriteUrl(node.url, type, slug, prefix);
    });

    // Rewrite Links (for attachments, pdfs, etc.)
    visit(tree, "link", (node: Link) => {
      node.url = rewriteUrl(node.url, type, slug, prefix);
    });
  };
}
