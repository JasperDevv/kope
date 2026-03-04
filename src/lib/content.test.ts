import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  getAllBlogPosts,
  getAllCaseStudies,
  getBlogPostBySlug,
  getCaseStudyBySlug,
} from "@/lib/content";

describe("content fallback layer", () => {
  it("filters out draft blog posts from the public listing", async () => {
    const posts = await getAllBlogPosts();

    assert.ok(posts.length > 0);
    assert.equal(posts.some((post) => post.draft), false);
  });

  it("resolves a known blog slug", async () => {
    const post = await getBlogPostBySlug(
      "a-single-offsite-market-multiple-locations",
    );

    assert.equal(post?.title, "A single Offsite Market. Multiple locations.");
  });

  it("filters out draft case studies from the public listing", async () => {
    const studies = await getAllCaseStudies();

    assert.ok(studies.length > 0);
    assert.equal(studies.some((study) => study.draft), false);
  });

  it("resolves a known case study slug", async () => {
    const study = await getCaseStudyBySlug("drawing-automation");

    assert.ok(study?.title);
  });
});
