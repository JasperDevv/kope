"use client";

import { NextStudio } from "next-sanity/studio";

import config from "../../../../sanity.config";

export default function StudioPage() {
  if (
    !process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ||
    !process.env.NEXT_PUBLIC_SANITY_DATASET
  ) {
    return (
      <main className="kope-container py-24">
        <div className="kope-surface rounded-[2rem] p-8">
          <h1 className="mb-4 text-3xl font-semibold">Sanity Studio is not configured</h1>
          <p className="text-lg leading-8 text-black/68">
            Add <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and{" "}
            <code>NEXT_PUBLIC_SANITY_DATASET</code> to enable the embedded Studio.
          </p>
        </div>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
