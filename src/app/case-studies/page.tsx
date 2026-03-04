import type { Metadata } from "next";
import Link from "next/link";

import { ArticleCard } from "@/components/article-card";
import { SiteShell } from "@/components/site-shell";
import { getAllCaseStudies } from "@/lib/content";
import { normalizeLabel } from "@/lib/site";

type CaseStudyIndexPageProps = {
  searchParams: Promise<{ category?: string; audience?: string }>;
};

export const metadata: Metadata = {
  title: "KOPE | Case Studies",
  description: "Practical examples of KOPE across digital delivery and offsite workflows.",
  alternates: {
    canonical: "/case-studies",
  },
};

export default async function CaseStudyIndexPage({
  searchParams,
}: CaseStudyIndexPageProps) {
  const [studies, resolvedSearchParams] = await Promise.all([
    getAllCaseStudies(),
    searchParams,
  ]);
  const activeCategory = resolvedSearchParams.category || "";
  const activeAudience = resolvedSearchParams.audience || "";
  const categories = Array.from(
    new Set(studies.map((study) => study.category).filter(Boolean)),
  ) as string[];
  const audiences = Array.from(
    new Set(studies.map((study) => study.solutionAudience).filter(Boolean)),
  ) as string[];

  const filteredStudies = studies.filter((study) => {
    const categoryMatch = activeCategory ? study.category === activeCategory : true;
    const audienceMatch = activeAudience
      ? study.solutionAudience === activeAudience
      : true;
    return categoryMatch && audienceMatch;
  });

  return (
    <SiteShell>
      <section className="kope-container py-20 md:py-24">
        <div className="mb-10 max-w-4xl">
          <span className="kope-pill kope-pill--primary mb-5">Case Studies</span>
          <h1 className="mb-5 text-5xl font-semibold tracking-tight text-[#071218] md:text-7xl">
            Delivery outcomes across KOPE products, workflows, and clients.
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-black/68">
            These routes are now driven by Sanity-ready data, with the imported
            Webflow export acting as the local content source until the CMS is
            connected.
          </p>
        </div>

        <div className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-black/45">
          Filter by category
        </div>
        <div className="kope-filter-bar mb-8">
          <Link
            href={activeAudience ? `/case-studies?audience=${activeAudience}` : "/case-studies"}
            className="kope-filter-link"
            data-active={!activeCategory}
          >
            All
          </Link>
          {categories.map((category) => (
            <Link
              key={category}
              href={`/case-studies?category=${encodeURIComponent(category)}${
                activeAudience ? `&audience=${encodeURIComponent(activeAudience)}` : ""
              }`}
              className="kope-filter-link"
              data-active={activeCategory === category}
            >
              {normalizeLabel(category)}
            </Link>
          ))}
        </div>

        <div className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-black/45">
          Filter by audience
        </div>
        <div className="kope-filter-bar mb-10">
          <Link
            href={activeCategory ? `/case-studies?category=${activeCategory}` : "/case-studies"}
            className="kope-filter-link"
            data-active={!activeAudience}
          >
            All audiences
          </Link>
          {audiences.map((audience) => (
            <Link
              key={audience}
              href={`/case-studies?audience=${encodeURIComponent(audience)}${
                activeCategory ? `&category=${encodeURIComponent(activeCategory)}` : ""
              }`}
              className="kope-filter-link"
              data-active={activeAudience === audience}
            >
              {normalizeLabel(audience)}
            </Link>
          ))}
        </div>

        <div className="kope-grid md:grid-cols-2 xl:grid-cols-3">
          {filteredStudies.map((study) => (
            <ArticleCard
              key={study._id}
              href={`/case-studies/${study.slug}`}
              title={study.title}
              description={study.shortDescription || study.metaDescription}
              imageUrl={study.featuredImageUrl}
              eyebrow={study.category}
              date={study.date || study.publishedAt}
            />
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
