import { defineField, defineType } from "sanity";

export const blogPostType = defineType({
  name: "blogPost",
  title: "Blog Post",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 3 }),
    defineField({ name: "tagline", title: "Tagline", type: "string" }),
    defineField({ name: "introText", title: "Intro Text", type: "text", rows: 3 }),
    defineField({ name: "closingText", title: "Closing Text", type: "text", rows: 3 }),
    defineField({ name: "featuredImage", title: "Featured Image", type: "image" }),
    defineField({ name: "bodyHtml", title: "Body HTML", type: "text", rows: 18 }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Feature Update", value: "feature-update" },
          { title: "News", value: "news" },
          { title: "Opinion", value: "opinion" },
          { title: "Team and Culture", value: "team-and-culture" },
        ],
      },
    }),
    defineField({ name: "author", title: "Author", type: "reference", to: [{ type: "author" }] }),
    defineField({ name: "featured", title: "Featured", type: "boolean", initialValue: false }),
    defineField({ name: "showOnHomepageFeaturedBlock", title: "Show on homepage featured block", type: "boolean", initialValue: false }),
    defineField({ name: "showOnOffsiteProductsFeaturedBlock", title: "Show on offsite-products featured block", type: "boolean", initialValue: false }),
    defineField({ name: "publishedAt", title: "Published At", type: "datetime" }),
    defineField({ name: "date", title: "Display Date", type: "datetime" }),
    defineField({ name: "createdAt", title: "Source Created At", type: "datetime" }),
    defineField({ name: "updatedAt", title: "Source Updated At", type: "datetime" }),
    defineField({ name: "sourceCollectionId", title: "Source Collection ID", type: "string" }),
    defineField({ name: "sourceItemId", title: "Source Item ID", type: "string" }),
    defineField({ name: "draft", title: "Draft", type: "boolean", initialValue: false }),
    defineField({ name: "archived", title: "Archived", type: "boolean", initialValue: false }),
    defineField({ name: "seoTitle", title: "SEO Title", type: "string" }),
    defineField({ name: "seoDescription", title: "SEO Description", type: "text", rows: 3 }),
  ],
});
