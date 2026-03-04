import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { HtmlFragment } from "@/components/html-fragment";
import { getStaticPage, getStaticPages } from "@/lib/static-pages";
import { slugToPath } from "@/lib/site";

type StaticPageProps = {
  params: Promise<{ slug?: string[] }>;
};

export async function generateStaticParams() {
  const pages = await getStaticPages();
  return pages
    .filter((page) => page.route !== "/404")
    .map((page) => ({
      slug: page.route === "/" ? [] : page.route.split("/").filter(Boolean),
    }));
}

export async function generateMetadata({
  params,
}: StaticPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const page = await getStaticPage(slugToPath(resolvedParams.slug));

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.description || undefined,
    openGraph: {
      title: page.ogTitle || page.title,
      description: page.ogDescription || page.description || undefined,
      url: page.route,
      type: "website",
    },
    alternates: {
      canonical: page.route,
    },
  };
}

export default async function StaticPage({ params }: StaticPageProps) {
  const resolvedParams = await params;
  const route = slugToPath(resolvedParams.slug);
  const page = await getStaticPage(route);

  if (!page) {
    notFound();
  }

  return (
    <div className={page.bodyClass || undefined}>
      <HtmlFragment html={page.html} />
    </div>
  );
}
