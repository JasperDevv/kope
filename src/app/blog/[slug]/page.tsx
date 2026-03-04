/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { RichContent } from "@/components/rich-content";
import { SiteShell } from "@/components/site-shell";
import { getBlogPostBySlug } from "@/lib/content";
import { formatDate, normalizeLabel } from "@/lib/site";

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const { getAllBlogPosts } = await import("@/lib/content");
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.summary || undefined,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.summary || undefined,
      type: "article",
      url: `/blog/${post.slug}`,
      images: post.featuredImageUrl ? [post.featuredImageUrl] : undefined,
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <SiteShell>
      <article className="kope-container py-16 md:py-20">
        <Link href="/blog" className="mb-8 inline-flex text-sm font-medium text-black/60">
          Back to blog
        </Link>

        <div className="kope-surface rounded-[2rem] p-6 md:p-10">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            {post.category ? (
              <span className="kope-pill kope-pill--primary">
                {normalizeLabel(post.category)}
              </span>
            ) : null}
            {post.date || post.publishedAt ? (
              <span className="text-sm text-black/55">
                {formatDate(post.date || post.publishedAt)}
              </span>
            ) : null}
            {post.author?.name ? (
              <span className="text-sm text-black/55">By {post.author.name}</span>
            ) : null}
          </div>

          <h1 className="mb-5 max-w-4xl text-4xl font-semibold tracking-tight text-[#071218] md:text-6xl">
            {post.title}
          </h1>

          {post.summary ? (
            <p className="mb-8 max-w-3xl text-lg leading-8 text-black/68">
              {post.summary}
            </p>
          ) : null}

          {post.featuredImageUrl ? (
            <div className="mb-10 overflow-hidden rounded-[1.75rem] border border-black/6">
              <img
                src={post.featuredImageUrl}
                alt=""
                className="max-h-[35rem] w-full object-cover"
              />
            </div>
          ) : null}

          <RichContent html={post.bodyHtml} />
        </div>
      </article>
    </SiteShell>
  );
}
