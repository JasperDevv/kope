/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { RichContent } from "@/components/rich-content";
import { SiteShell } from "@/components/site-shell";
import { getCaseStudyBySlug } from "@/lib/content";
import { formatDate, normalizeLabel } from "@/lib/site";

type CaseStudyDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const { getAllCaseStudies } = await import("@/lib/content");
  const studies = await getAllCaseStudies();
  return studies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);

  if (!study) {
    return {};
  }

  return {
    title: study.seoTitle || study.title,
    description:
      study.seoDescription || study.shortDescription || study.metaDescription || undefined,
    alternates: {
      canonical: `/case-studies/${study.slug}`,
    },
    openGraph: {
      title: study.seoTitle || study.title,
      description:
        study.seoDescription || study.shortDescription || study.metaDescription || undefined,
      url: `/case-studies/${study.slug}`,
      type: "article",
      images: study.featuredImageUrl ? [study.featuredImageUrl] : undefined,
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: CaseStudyDetailPageProps) {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  return (
    <SiteShell>
      <article className="kope-container py-16 md:py-20">
        <Link
          href="/case-studies"
          className="mb-8 inline-flex text-sm font-medium text-black/60"
        >
          Back to case studies
        </Link>

        <div className="kope-surface rounded-[2rem] p-6 md:p-10">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            {study.category ? (
              <span className="kope-pill kope-pill--primary">
                {normalizeLabel(study.category)}
              </span>
            ) : null}
            {study.solutionAudience ? (
              <span className="kope-pill kope-pill--ghost">
                {normalizeLabel(study.solutionAudience)}
              </span>
            ) : null}
            {study.date || study.publishedAt ? (
              <span className="text-sm text-black/55">
                {formatDate(study.date || study.publishedAt)}
              </span>
            ) : null}
          </div>

          <h1 className="mb-5 max-w-4xl text-4xl font-semibold tracking-tight text-[#071218] md:text-6xl">
            {study.title}
          </h1>

          {study.clientName ? (
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-black/45">
              Client: {study.clientName}
            </p>
          ) : null}

          {study.shortDescription || study.metaDescription ? (
            <p className="mb-8 max-w-3xl text-lg leading-8 text-black/68">
              {study.shortDescription || study.metaDescription}
            </p>
          ) : null}

          {study.featuredImageUrl ? (
            <div className="mb-10 overflow-hidden rounded-[1.75rem] border border-black/6">
              <img
                src={study.featuredImageUrl}
                alt=""
                className="max-h-[35rem] w-full object-cover"
              />
            </div>
          ) : null}

          <RichContent html={study.bodyHtml} />
        </div>
      </article>
    </SiteShell>
  );
}
