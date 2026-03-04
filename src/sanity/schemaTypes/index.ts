import { authorType } from "@/sanity/schemaTypes/author";
import { blogPostType } from "@/sanity/schemaTypes/blog-post";
import { caseStudyType } from "@/sanity/schemaTypes/case-study";
import { siteSettingsType } from "@/sanity/schemaTypes/site-settings";

export const schemaTypes = [
  authorType,
  blogPostType,
  caseStudyType,
  siteSettingsType,
];
