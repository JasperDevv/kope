import fs from "node:fs/promises";
import path from "node:path";
import * as cheerio from "cheerio";

const SITE_ORIGIN = "https://www.kope.ai";
const OUTPUT_DIR = path.join(process.cwd(), "src", "data", "generated");

const STATIC_ROUTES = [
  "/",
  "/about/our-company",
  "/about/careers",
  "/about/investors-partners",
  "/get-started",
  "/legal/privacy-policy",
  "/offsite-products",
  "/platform",
  "/solutions/digital-supply-chain",
  "/solutions/fabrication",
  "/solutions/insights",
  "/categories/boarding",
  "/categories/coming-soon",
  "/categories/framed-wall-panels",
  "/categories/mass-timber",
  "/categories/precast-concrete-flooring",
  "/categories/structural-insulated-panels-sips",
  "/404",
];

function normalizePath(route) {
  return route === "/404" ? "/__generated-404" : route;
}

function rewriteUrl(value, currentRoute) {
  if (!value) {
    return value;
  }

  if (
    value.startsWith("#") ||
    value.startsWith("mailto:") ||
    value.startsWith("tel:") ||
    value.startsWith("javascript:") ||
    value.startsWith("data:")
  ) {
    return value;
  }

  if (value.startsWith("images/")) {
    return `/webflow/${value}`;
  }

  if (value.startsWith("js/")) {
    return `/webflow/${value}`;
  }

  if (value.startsWith("css/")) {
    return `/webflow/${value}`;
  }

  try {
    const resolved = new URL(value, `${SITE_ORIGIN}${currentRoute}`);

    if (resolved.origin === SITE_ORIGIN) {
      return `${resolved.pathname}${resolved.search}${resolved.hash}`;
    }

    return resolved.toString();
  } catch {
    return value;
  }
}

function rewriteSrcset(value, currentRoute) {
  if (!value) {
    return value;
  }

  return value
    .split(",")
    .map((entry) => {
      const trimmed = entry.trim();
      if (!trimmed) {
        return trimmed;
      }

      const [url, descriptor] = trimmed.split(/\s+/, 2);
      const rewritten = rewriteUrl(url, currentRoute);
      return descriptor ? `${rewritten} ${descriptor}` : rewritten;
    })
    .join(", ");
}

function extractTextMeta($, name, attr = "name") {
  return $(`meta[${attr}="${name}"]`).attr("content")?.trim() || null;
}

function cleanBody($, route) {
  $("script").remove();
  $("noscript").remove();

  $("*").each((_, element) => {
    const node = $(element);
    for (const attr of ["href", "src", "poster", "action", "data-src"]) {
      const value = node.attr(attr);
      if (value) {
        node.attr(attr, rewriteUrl(value, route));
      }
    }

    const srcset = node.attr("srcset");
    if (srcset) {
      node.attr("srcset", rewriteSrcset(srcset, route));
    }
  });

  return $("body").html()?.trim() || "";
}

async function fetchSnapshot(route) {
  const sourcePath = normalizePath(route);
  const response = await fetch(`${SITE_ORIGIN}${sourcePath}`, {
    headers: {
      "user-agent": "KOPE migration snapshot generator",
    },
  });

  const html = await response.text();
  const $ = cheerio.load(html);

  return {
    route,
    title: $("title").text().trim() || "KOPE",
    description:
      extractTextMeta($, "description") ||
      extractTextMeta($, "og:description", "property"),
    ogTitle: extractTextMeta($, "og:title", "property"),
    ogDescription: extractTextMeta($, "og:description", "property"),
    bodyClass: $("body").attr("class") || null,
    html: cleanBody($, route === "/404" ? "/" : route),
    sourceUrl: `${SITE_ORIGIN}${sourcePath}`,
    statusCode: response.status,
  };
}

async function main() {
  const snapshots = [];

  for (const route of STATIC_ROUTES) {
    const snapshot = await fetchSnapshot(route);
    snapshots.push(snapshot);
    console.log(`Captured ${route} (${snapshot.statusCode})`);
  }

  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  await fs.writeFile(
    path.join(OUTPUT_DIR, "static-pages.json"),
    JSON.stringify(snapshots, null, 2),
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
