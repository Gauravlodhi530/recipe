import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");

const SITE_URL = "https://foodie-recipe-website.netlify.app";
const TODAY = "2026-12-26";

// Import data directly by evaluating slugs safely via regex from source modules
function extractPublishedSlugs(filePath) {
  const src = fs.readFileSync(filePath, "utf8");
  const blocks = src.split("buildRecipe({").slice(1);
  const slugs = [];
  for (const block of blocks) {
    const isPublished = /editorialStatus:\s*["']published["']/.test(block);
    if (!isPublished) continue;
    const match = block.match(/slug:\s*["']([^"']+)["']/);
    if (match) slugs.push(match[1]);
  }
  return slugs;
}

function extractGuideSlugs(filePath) {
  const src = fs.readFileSync(filePath, "utf8");
  const matches = [...src.matchAll(/slug:\s*["']([^"']+)["'],\s*\r?\n\s*title:/g)];
  return matches.map((m) => m[1]);
}

function extractCategorySlugs(filePath) {
  const src = fs.readFileSync(filePath, "utf8");
  const matches = [...src.matchAll(/slug:\s*["']([^"']+)["'],\s*\r?\n\s*name:/g)];
  return matches.map((m) => m[1]);
}

const recipeFiles = [
  "src/data/recipesNorthIndian.js",
  "src/data/recipesSouthAndBreakfast.js",
  "src/data/recipesSnacksSweetsDrinks.js",
];

const publishedRecipeSlugs = recipeFiles.flatMap((rel) =>
  extractPublishedSlugs(path.join(rootDir, rel))
);
const guideSlugs = extractGuideSlugs(path.join(rootDir, "src/data/guides.js"));
const categorySlugs = extractCategorySlugs(path.join(rootDir, "src/data/categories.js"));

const staticRoutes = [
  { loc: "/", priority: "1.0", changefreq: "weekly" },
  { loc: "/recipes", priority: "0.9", changefreq: "weekly" },
  { loc: "/categories", priority: "0.8", changefreq: "weekly" },
  { loc: "/guides", priority: "0.9", changefreq: "weekly" },
  { loc: "/about", priority: "0.6", changefreq: "monthly" },
  { loc: "/author", priority: "0.5", changefreq: "monthly" },
  { loc: "/editorial-policy", priority: "0.5", changefreq: "monthly" },
  { loc: "/contact", priority: "0.5", changefreq: "monthly" },
  { loc: "/privacy-policy", priority: "0.4", changefreq: "yearly" },
  { loc: "/terms", priority: "0.4", changefreq: "yearly" },
  { loc: "/disclaimer", priority: "0.4", changefreq: "yearly" },
  { loc: "/cookie-policy", priority: "0.4", changefreq: "yearly" },
  { loc: "/accessibility", priority: "0.4", changefreq: "yearly" },
  { loc: "/press-media", priority: "0.3", changefreq: "yearly" },
  { loc: "/sitemap", priority: "0.4", changefreq: "monthly" },
];

const entries = [
  ...staticRoutes,
  ...categorySlugs.map((slug) => ({
    loc: `/categories/${slug}`,
    priority: "0.7",
    changefreq: "weekly",
  })),
  ...publishedRecipeSlugs.map((slug) => ({
    loc: `/recipes/${slug}`,
    priority: "0.8",
    changefreq: "monthly",
  })),
  ...guideSlugs.map((slug) => ({
    loc: `/guides/${slug}`,
    priority: "0.8",
    changefreq: "monthly",
  })),
];

const xml = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
  ...entries.map(
    (item) =>
      `  <url>\n    <loc>${SITE_URL}${item.loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${item.changefreq}</changefreq>\n    <priority>${item.priority}</priority>\n  </url>`
  ),
  `</urlset>`,
  ``,
].join("\n");

const robots = [
  "User-agent: *",
  "Allow: /",
  "Disallow: /create-recipe",
  "Disallow: /my-recipes",
  "Disallow: /editorial-drafts",
  "Disallow: /recipe/detail/",
  "",
  `Sitemap: ${SITE_URL}/sitemap.xml`,
  "",
].join("\n");

fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, "sitemap.xml"), xml, "utf8");
fs.writeFileSync(path.join(publicDir, "robots.txt"), robots, "utf8");

console.log(
  `Generated sitemap.xml (${entries.length} URLs: ${staticRoutes.length} static, ${categorySlugs.length} categories, ${publishedRecipeSlugs.length} published recipes, ${guideSlugs.length} guides) and robots.txt`
);
