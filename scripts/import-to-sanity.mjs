import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !dataset || !token) {
  console.error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, or SANITY_API_WRITE_TOKEN.",
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: "2025-02-19",
  useCdn: false,
});

const GENERATED_DIR = path.join(process.cwd(), "src", "data", "generated");

async function loadJson(fileName) {
  const file = await fs.readFile(path.join(GENERATED_DIR, fileName), "utf8");
  return JSON.parse(file);
}

async function uploadImage(url) {
  if (!url) {
    return null;
  }

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch asset ${url}: ${response.status}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    const contentType =
      response.headers.get("content-type") || "application/octet-stream";
    const asset = await client.assets.upload("image", Buffer.from(arrayBuffer), {
      contentType,
      filename: url.split("/").pop() || "asset",
    });

    return {
      _type: "image",
      asset: {
        _type: "reference",
        _ref: asset._id,
      },
    };
  } catch (error) {
    console.warn(`Asset upload skipped for ${url}:`, error.message);
    return null;
  }
}

function documentBase(record) {
  return Object.fromEntries(
    Object.entries(record).filter(
      ([key, value]) =>
        !["featuredImageUrl", "authorSlug", "draft"].includes(key) &&
        value !== undefined,
    ),
  );
}

async function main() {
  const [authors, blogPosts, caseStudies, siteSettings] = await Promise.all([
    loadJson("authors.json"),
    loadJson("blog-posts.json"),
    loadJson("case-studies.json"),
    loadJson("site-settings.json"),
  ]);

  for (const author of authors) {
    await client.createOrReplace({
      ...author,
      slug: author.slug
        ? {
            _type: "slug",
            current: author.slug,
          }
        : undefined,
    });
  }

  for (const post of blogPosts) {
    const featuredImage = await uploadImage(post.featuredImageUrl);
    await client.createOrReplace({
      ...documentBase(post),
      slug: post.slug ? { _type: "slug", current: post.slug } : undefined,
      featuredImage,
      author:
        post.authorSlug && !post.draft
          ? {
              _type: "reference",
              _ref: `author.${post.authorSlug}`,
            }
          : undefined,
    });
  }

  for (const study of caseStudies) {
    const featuredImage = await uploadImage(study.featuredImageUrl);
    await client.createOrReplace({
      ...documentBase(study),
      slug: study.slug ? { _type: "slug", current: study.slug } : undefined,
      featuredImage,
    });
  }

  await client.createOrReplace(siteSettings);
  console.log("Sanity import completed.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
