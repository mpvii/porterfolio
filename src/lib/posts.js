import { marked } from "marked";

// Every markdown file in src/content/posts becomes a blog post.
// Add a new post by dropping a .md file in that folder.
const modules = import.meta.glob("../content/posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { data: {}, body: raw };

  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if (value.startsWith("[") && value.endsWith("]")) {
      value = value
        .slice(1, -1)
        .split(",")
        .map((v) => v.trim().replace(/^['"]|['"]$/g, ""))
        .filter(Boolean);
    } else {
      value = value.replace(/^['"]|['"]$/g, "");
    }
    data[key] = value;
  }
  return { data, body: raw.slice(match[0].length) };
}

function slugFromPath(path) {
  return path.split("/").pop().replace(/\.md$/, "");
}

const posts = Object.entries(modules)
  .map(([path, raw]) => {
    const { data, body } = parseFrontmatter(raw);
    const slug = slugFromPath(path);
    return {
      slug,
      title: data.title || slug,
      date: data.date || "",
      summary: data.summary || "",
      tags: Array.isArray(data.tags) ? data.tags : [],
      body,
    };
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export function getAllPosts() {
  return posts;
}

export function getPost(slug) {
  return posts.find((p) => p.slug === slug);
}

export function renderMarkdown(markdown) {
  return marked.parse(markdown);
}

export function formatDate(date) {
  if (!date) return "";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
