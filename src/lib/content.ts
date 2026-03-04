import { createClient } from "@sanity/client";
import { cache } from "react";

import { readGeneratedJson } from "@/lib/json";
import type {
  Author,
  BlogPost,
  CaseStudy,
  SiteSettings,
} from "@/types/content";

const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  token: process.env.SANITY_API_READ_TOKEN,
  apiVersion: "2025-02-19",
  useCdn: process.env.NODE_ENV === "production",
};

const hasSanityConfig = Boolean(
  sanityConfig.projectId && sanityConfig.dataset,
);

const sanityClient = hasSanityConfig
  ? createClient({
      projectId: sanityConfig.projectId!,
      dataset: sanityConfig.dataset!,
      apiVersion: sanityConfig.apiVersion,
      token: sanityConfig.token,
      useCdn: sanityConfig.useCdn,
    })
  : null;

function getSortDate(item: {
  date?: string | null;
  publishedAt?: string | null;
  createdAt?: string | null;
}) {
  return item.date ?? item.publishedAt ?? item.createdAt ?? null;
}

function hydrateBlogPosts(posts: BlogPost[], authors: Author[]) {
  const authorMap = new Map(authors.map((author) => [author.slug, author]));

  return posts
    .map((post) => ({
      ...post,
      author: post.authorSlug ? authorMap.get(post.authorSlug) ?? null : null,
    }))
    .sort((left, right) => {
      const rightDate = getSortDate(right);
      const leftDate = getSortDate(left);
      return Number(new Date(rightDate || 0)) - Number(new Date(leftDate || 0));
    });
}

async function readLocalAuthors() {
  return readGeneratedJson<Author[]>("authors.json");
}

async function readLocalBlogPosts() {
  const [posts, authors] = await Promise.all([
    readGeneratedJson<BlogPost[]>("blog-posts.json"),
    readLocalAuthors(),
  ]);

  return hydrateBlogPosts(posts, authors);
}

async function readLocalCaseStudies() {
  const studies = await readGeneratedJson<CaseStudy[]>("case-studies.json");
  return studies.sort((left, right) => {
    const rightDate = getSortDate(right);
    const leftDate = getSortDate(left);
    return Number(new Date(rightDate || 0)) - Number(new Date(leftDate || 0));
  });
}

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  if (sanityClient) {
    const settings = await sanityClient.fetch<SiteSettings | null>(
      `*[_type == "siteSettings"][0]{
        _id,
        _type,
        siteTitle,
        siteUrl,
        defaultSeoTitle,
        defaultSeoDescription,
        socialImage,
        contactEmail,
        footerLinks
      }`,
    );

    if (settings) {
      return settings;
    }
  }

  return readGeneratedJson<SiteSettings>("site-settings.json");
});

export const getAllBlogPosts = cache(async (): Promise<BlogPost[]> => {
  if (sanityClient) {
    const posts = await sanityClient.fetch<BlogPost[]>(
      `*[_type == "blogPost" && !coalesce(draft, false) && !coalesce(archived, false)] | order(coalesce(date, publishedAt) desc){
        _id,
        _type,
        title,
        "slug": slug.current,
        archived,
        draft,
        createdAt,
        updatedAt,
        publishedAt,
        date,
        category,
        featured,
        summary,
        bodyHtml,
        tagline,
        introText,
        closingText,
        thumbnailImageUrl,
        showOnHomepageFeaturedBlock,
        showOnOffsiteProductsFeaturedBlock,
        sourceCollectionId,
        sourceItemId,
        seoTitle,
        seoDescription,
        "featuredImageUrl": featuredImage.asset->url,
        "authorSlug": author->slug.current,
        "author": author->{
          _id,
          _type,
          "slug": slug.current,
          name,
          role,
          bio
        }
      }`,
    );

    return posts;
  }

  return (await readLocalBlogPosts()).filter(
    (post) => !post.draft && !post.archived,
  );
});

export const getBlogPostBySlug = cache(async (slug: string) => {
  const posts = await getAllBlogPosts();
  return posts.find((post) => post.slug === slug) ?? null;
});

export const getAllCaseStudies = cache(async (): Promise<CaseStudy[]> => {
  if (sanityClient) {
    const studies = await sanityClient.fetch<CaseStudy[]>(
      `*[_type == "caseStudy" && !coalesce(draft, false) && !coalesce(archived, false)] | order(coalesce(date, publishedAt) desc){
        _id,
        _type,
        title,
        "slug": slug.current,
        archived,
        draft,
        createdAt,
        updatedAt,
        publishedAt,
        date,
        category,
        featured,
        clientName,
        metaDescription,
        bodyHtml,
        solutionAudience,
        shortDescription,
        sourceCollectionId,
        sourceItemId,
        seoTitle,
        seoDescription,
        "featuredImageUrl": featuredImage.asset->url
      }`,
    );

    return studies;
  }

  return (await readLocalCaseStudies()).filter(
    (study) => !study.draft && !study.archived,
  );
});

export const getCaseStudyBySlug = cache(async (slug: string) => {
  const studies = await getAllCaseStudies();
  return studies.find((study) => study.slug === slug) ?? null;
});
