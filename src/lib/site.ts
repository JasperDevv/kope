export const SITE_URL = "https://www.kope.ai";

export const STATIC_MARKETING_ROUTES = [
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
] as const;

export function pathToSlug(pathname: string) {
  if (pathname === "/") {
    return [];
  }

  return pathname.split("/").filter(Boolean);
}

export function slugToPath(slug?: string[]) {
  if (!slug || slug.length === 0) {
    return "/";
  }

  return `/${slug.join("/")}`;
}

export function absoluteUrl(pathname: string) {
  return new URL(pathname, SITE_URL).toString();
}

export function formatDate(date?: string | null) {
  if (!date) {
    return null;
  }

  const value = new Date(date);
  if (Number.isNaN(value.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(value);
}

export function normalizeLabel(value?: string | null) {
  if (!value) {
    return "";
  }

  return value
    .replace(/-/g, " ")
    .replace(/\b\w/g, (match) => match.toUpperCase());
}
