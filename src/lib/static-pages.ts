import { cache } from "react";
import * as cheerio from "cheerio";

import { readGeneratedJson } from "@/lib/json";
import type { StaticPageSnapshot } from "@/types/content";

export const getStaticPages = cache(async () => {
  return readGeneratedJson<StaticPageSnapshot[]>("static-pages.json");
});

export async function getStaticPage(route: string) {
  const pages = await getStaticPages();
  return pages.find((page) => page.route === route) ?? null;
}

export const getShellFragments = cache(async () => {
  const home = await getStaticPage("/");
  if (!home) {
    return { globalStylesHtml: "", headerHtml: "", footerHtml: "" };
  }

  const $ = cheerio.load(home.html);

  return {
    globalStylesHtml: $("div.globalstyles.w-embed").toString(),
    headerHtml: $("header.header").toString(),
    footerHtml: $("section.s-footer").toString(),
  };
});
