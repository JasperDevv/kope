import { defineField, defineType } from "sanity";

export const caseStudyType = defineType({
  name: "caseStudy",
  title: "Case Study",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    defineField({ name: "shortDescription", title: "Short Description", type: "text", rows: 3 }),
    defineField({ name: "metaDescription", title: "Meta Description", type: "text", rows: 3 }),
    defineField({ name: "clientName", title: "Client Name", type: "string" }),
    defineField({ name: "featuredImage", title: "Featured Image", type: "image" }),
    defineField({ name: "bodyHtml", title: "Body HTML", type: "text", rows: 18 }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "KOPE", value: "kope" },
          { title: "KOPE Lab", value: "kopelab" },
        ],
      },
    }),
    defineField({
      name: "solutionAudience",
      title: "Solution Audience",
      type: "string",
      options: {
        list: [
          { title: "Specifiers", value: "Specifiers" },
          { title: "Suppliers", value: "Suppliers" },
        ],
      },
    }),
    defineField({ name: "featured", title: "Featured", type: "boolean", initialValue: false }),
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
