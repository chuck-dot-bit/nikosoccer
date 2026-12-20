import fs from "fs";
import path from "path";

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  order: number;
  minutes: number;
  content: string;
};

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function tipsDir(): string {
  return path.resolve(process.cwd(), "content", "tips");
}

function parseFrontmatter(block: string): Record<string, string> {
  const data: Record<string, string> = {};
  for (const line of block.split(/\r?\n/)) {
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match) continue;
    let value = match[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[match[1]] = value;
  }
  return data;
}

function readArticle(slug: string): Article | null {
  if (!SLUG.test(slug)) return null;
  const root = tipsDir();
  const file = path.resolve(root, `${slug}.md`);
  if (path.dirname(file) !== root) return null;
  if (!fs.existsSync(file)) return null;

  const raw = fs.readFileSync(file, "utf8");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return null;

  const data = parseFrontmatter(match[1]);
  const content = match[2].trim();
  if (!data.title || !data.description || !data.date) return null;

  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    order: Number.parseInt(data.order ?? "99", 10) || 99,
    minutes: Math.max(1, Math.round(words / 220)),
    content,
  };
}

export function getArticles(): Article[] {
  const root = tipsDir();
  if (!fs.existsSync(root)) return [];
  return fs
    .readdirSync(root)
    .filter((name) => name.endsWith(".md"))
    .map((name) => readArticle(name.slice(0, -3)))
    .filter((article): article is Article => article !== null)
    .sort((a, b) => a.order - b.order || a.date.localeCompare(b.date));
}

export function getArticle(slug: string): Article | null {
  return readArticle(slug);
}

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatArticleDate(iso: string): string {
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return iso;
  const month = months[Number(match[2]) - 1];
  if (!month) return iso;
  return `${Number(match[3])} ${month} ${match[1]}`;
}
