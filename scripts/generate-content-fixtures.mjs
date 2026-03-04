import fs from "node:fs/promises";
import path from "node:path";
import { parse } from "csv-parse/sync";

const BLOG_CSV = "/Users/mac/Downloads/KOPE - 📄 Blogs (1).csv";
const CASE_STUDY_CSV = "/Users/mac/Downloads/KOPE - 📄 Case Studies (1).csv";
const OUTPUT_DIR = path.join(process.cwd(), "src", "data", "generated");

function titleize(slug) {
  if (!slug) {
    return "";
  }

  if (slug === "kope-team") {
    return "KOPE Team";
  }

  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function toBoolean(value) {
  return String(value).trim().toLowerCase() === "true";
}

function toIsoDate(value) {
  if (!value) {
    return null;
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return parsed.toISOString();
}

function compactObject(record) {
  return Object.fromEntries(
    Object.entries(record).filter(([, value]) => value !== undefined),
  );
}

async function readCsv(filePath) {
  const raw = await fs.readFile(filePath, "utf8");
  return parse(raw, {
    columns: true,
    skip_empty_lines: true,
    bom: true,
  });
}

async function main() {
  const [blogRows, caseStudyRows] = await Promise.all([
    readCsv(BLOG_CSV),
    readCsv(CASE_STUDY_CSV),
  ]);

  const authors = Array.from(
    new Set(blogRows.map((row) => row.Author).filter(Boolean)),
  ).map((slug) =>
    compactObject({
      _id: `author.${slug}`,
      _type: "author",
      slug,
      name: titleize(slug),
      role: slug === "kope-team" ? "Editorial" : "Author",
      bio: null,
      imageUrl: null,
    }),
  );

  const blogPosts = blogRows.map((row) =>
    compactObject({
      _id: `blogPost.${row["Item ID"]}`,
      _type: "blogPost",
      title: row.Title?.trim(),
      slug: row.Slug?.trim(),
      archived: toBoolean(row.Archived),
      draft: toBoolean(row.Draft),
      createdAt: toIsoDate(row["Created On"]),
      updatedAt: toIsoDate(row["Updated On"]),
      publishedAt: toIsoDate(row["Published On"]) ?? toIsoDate(row.Date),
      date: toIsoDate(row.Date),
      featuredImageUrl: row["Featured Image"]?.trim() || null,
      category: row.Category?.trim() || null,
      authorSlug: row.Author?.trim() || null,
      featured: toBoolean(row["Featured?"]),
      summary: row.Summary?.trim() || null,
      bodyHtml: row.Content?.trim() || "",
      tagline: row.Tagline?.trim() || null,
      introText: row["Intro Text (Redundant)"]?.trim() || null,
      closingText: row["Closing Text (Redundant)"]?.trim() || null,
      thumbnailImageUrl: row["Thumbnail Image (Redundant)"]?.trim() || null,
      showOnHomepageFeaturedBlock: toBoolean(
        row["Show on homepage in featured block"],
      ),
      showOnOffsiteProductsFeaturedBlock: toBoolean(
        row["Show on Offsite Products Listing page in featured block"],
      ),
      sourceCollectionId: row["Collection ID"]?.trim() || null,
      sourceItemId: row["Item ID"]?.trim() || null,
      seoTitle: row.Title?.trim() || null,
      seoDescription: row.Summary?.trim() || null,
    }),
  );

  const caseStudies = caseStudyRows.map((row) =>
    compactObject({
      _id: `caseStudy.${row["Item ID"]}`,
      _type: "caseStudy",
      title: row.Title?.trim(),
      slug: row.Slug?.trim(),
      archived: toBoolean(row.Archived),
      draft: toBoolean(row.Draft),
      createdAt: toIsoDate(row["Created On"]),
      updatedAt: toIsoDate(row["Updated On"]),
      publishedAt: toIsoDate(row["Published On"]) ?? toIsoDate(row.Date),
      date: toIsoDate(row.Date),
      featuredImageUrl: row["Featured Image"]?.trim() || null,
      category: row.Category?.trim() || null,
      featured: toBoolean(row["Featured?"]),
      clientName: row["Client name"]?.trim() || null,
      metaDescription: row["Meta Description"]?.trim() || null,
      bodyHtml: row.Content?.trim() || "",
      solutionAudience: row["Solutions Identifier"]?.trim() || null,
      shortDescription: row["Short description"]?.trim() || null,
      sourceCollectionId: row["Collection ID"]?.trim() || null,
      sourceItemId: row["Item ID"]?.trim() || null,
      seoTitle: row.Title?.trim() || null,
      seoDescription:
        row["Meta Description"]?.trim() ||
        row["Short description"]?.trim() ||
        null,
    }),
  );

  const siteSettings = {
    _id: "siteSettings.default",
    _type: "siteSettings",
    siteTitle: "KOPE",
    siteUrl: "https://www.kope.ai",
    defaultSeoTitle: "KOPE | Your platform for Offsite construction",
    defaultSeoDescription:
      "KOPE is the software platform for offsite construction, integrating products, workflows, and delivery across the project lifecycle.",
    socialImage: "/webflow/images/home-hero.png",
    contactEmail: "hello@kope.ai",
    footerLinks: [
      { title: "Our Company", href: "/about/our-company" },
      { title: "Careers", href: "/about/careers" },
      { title: "Investors & Partners", href: "/about/investors-partners" },
      { title: "Blog", href: "/blog" },
      { title: "Case Studies", href: "/case-studies" },
      { title: "Privacy Policy", href: "/legal/privacy-policy" },
    ],
  };

  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  await Promise.all([
    fs.writeFile(
      path.join(OUTPUT_DIR, "authors.json"),
      JSON.stringify(authors, null, 2),
    ),
    fs.writeFile(
      path.join(OUTPUT_DIR, "blog-posts.json"),
      JSON.stringify(blogPosts, null, 2),
    ),
    fs.writeFile(
      path.join(OUTPUT_DIR, "case-studies.json"),
      JSON.stringify(caseStudies, null, 2),
    ),
    fs.writeFile(
      path.join(OUTPUT_DIR, "site-settings.json"),
      JSON.stringify(siteSettings, null, 2),
    ),
  ]);

  console.log(
    `Generated ${blogPosts.length} blog fixtures, ${caseStudies.length} case study fixtures, and ${authors.length} authors.`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
