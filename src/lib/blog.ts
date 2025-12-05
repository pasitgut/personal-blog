import fs from "fs";
import path from "path";
import { Post } from "@/types";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content/posts");

export function getPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) return [];

  const entries = fs.readdirSync(postsDirectory, { withFileTypes: true });
  const folders = entries.filter((entry) => entry.isDirectory());

  const posts = folders.map((folder) => {
    const slug = folder.name;
    const fullPath = path.join(postsDirectory, slug, "index.mdx");

    if (!fs.existsSync(fullPath)) return null;

    const fileContent = fs.readFileSync(fullPath, "utf-8");
    const { data: meta, content } = matter(fileContent);

    return {
      slug,
      meta: meta as Post["meta"],
      content,
    };
  });
  return posts
    .filter((post): post is Post => post != null)
    .sort(
      (a, b) =>
        new Date(b.meta.date).getTime() - new Date(a.meta.date).getTime(),
    );
}

export function getPostBySlug(slug: string): Post | undefined {
  // const realSlug = slug.replace(/\.mdx$/, "");
  const fullPath = path.join(postsDirectory, slug, "index.mdx");
  if (!fs.existsSync(fullPath)) return undefined;

  const fileContent = fs.readFileSync(fullPath, "utf8");
  const { data: meta, content } = matter(fileContent);

  return { slug, meta: meta as Post["meta"], content };
}
