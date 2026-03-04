export type FooterLink = {
  title: string;
  href: string;
};

export type Author = {
  _id: string;
  _type: "author";
  slug: string;
  name: string;
  role?: string | null;
  bio?: string | null;
  imageUrl?: string | null;
};

export type BlogPost = {
  _id: string;
  _type: "blogPost";
  title: string;
  slug: string;
  archived?: boolean;
  draft?: boolean;
  createdAt?: string | null;
  updatedAt?: string | null;
  publishedAt?: string | null;
  date?: string | null;
  featuredImageUrl?: string | null;
  category?: string | null;
  authorSlug?: string | null;
  author?: Author | null;
  featured?: boolean;
  summary?: string | null;
  bodyHtml?: string;
  tagline?: string | null;
  introText?: string | null;
  closingText?: string | null;
  thumbnailImageUrl?: string | null;
  showOnHomepageFeaturedBlock?: boolean;
  showOnOffsiteProductsFeaturedBlock?: boolean;
  sourceCollectionId?: string | null;
  sourceItemId?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
};

export type CaseStudy = {
  _id: string;
  _type: "caseStudy";
  title: string;
  slug: string;
  archived?: boolean;
  draft?: boolean;
  createdAt?: string | null;
  updatedAt?: string | null;
  publishedAt?: string | null;
  date?: string | null;
  featuredImageUrl?: string | null;
  category?: string | null;
  featured?: boolean;
  clientName?: string | null;
  metaDescription?: string | null;
  bodyHtml?: string;
  solutionAudience?: string | null;
  shortDescription?: string | null;
  sourceCollectionId?: string | null;
  sourceItemId?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
};

export type SiteSettings = {
  _id: string;
  _type: "siteSettings";
  siteTitle: string;
  siteUrl: string;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
  socialImage?: string | null;
  contactEmail?: string | null;
  footerLinks?: FooterLink[];
};

export type StaticPageSnapshot = {
  route: string;
  title: string;
  description?: string | null;
  ogTitle?: string | null;
  ogDescription?: string | null;
  bodyClass?: string | null;
  html: string;
  sourceUrl: string;
  statusCode: number;
};

export type ContactFormSubmission = {
  name?: string;
  email: string;
  typeOfEnquiry?: string;
  typeOfEnquiryOther?: string;
  whereDidYouHearAboutUs?: string;
  hearAboutUsOther?: string;
  message?: string;
  sourcePage?: string;
  sourceLink?: string;
  company?: string;
};
