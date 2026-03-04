import type { Metadata } from "next";
import Link from "next/link";

import { ArticleCard } from "@/components/article-card";
import { SiteShell } from "@/components/site-shell";
import { getAllBlogPosts } from "@/lib/content";
import { normalizeLabel } from "@/lib/site";

type BlogIndexPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export const metadata: Metadata = {
  title: "KOPE | Blog",
  description: "The latest news and insights in our industry.",
  alternates: {
    canonical: "/blog",
  },
};

export default async function BlogIndexPage({
  searchParams,
}: BlogIndexPageProps) {
  const [posts, resolvedSearchParams] = await Promise.all([
    getAllBlogPosts(),
    searchParams,
  ]);
  const activeCategory = resolvedSearchParams.category || "";
  const categories = Array.from(
    new Set(posts.map((post) => post.category).filter(Boolean)),
  ) as string[];

  const filteredPosts = activeCategory
    ? posts.filter((post) => post.category === activeCategory)
    : posts;

  return (
    <SiteShell>
      <section className="kope-container py-20 md:py-24">
        <div className="mb-10 max-w-4xl">
          <span className="kope-pill kope-pill--primary mb-5">Blog</span>
          <h1 className="mb-5 text-5xl font-semibold tracking-tight text-[#071218] md:text-7xl">
            Industry news, product updates, and KOPE thinking.
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-black/68">
            The new stack now reads these posts from Sanity when configured, and
            falls back to the imported Webflow export locally until credentials are
            added.
          </p>
        </div>

        <div className="kope-filter-bar mb-10">
          <Link href="/blog" className="kope-filter-link" data-active={!activeCategory}>
            All posts
          </Link>
          {categories.map((category) => (
            <Link
              key={category}
              href={`/blog?category=${encodeURIComponent(category)}`}
              className="kope-filter-link"
              data-active={activeCategory === category}
            >
              {normalizeLabel(category)}
            </Link>
          ))}
        </div>

        <div className="kope-grid md:grid-cols-2 xl:grid-cols-3">
          {filteredPosts.map((post) => (
            <ArticleCard
              key={post._id}
              href={`/blog/${post.slug}`}
              title={post.title}
              description={post.summary || post.seoDescription}
              imageUrl={post.featuredImageUrl}
              eyebrow={post.category}
              date={post.date || post.publishedAt}
            />
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
