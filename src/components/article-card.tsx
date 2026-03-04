/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

import { formatDate, normalizeLabel } from "@/lib/site";

type ArticleCardProps = {
  href: string;
  title: string;
  description?: string | null;
  imageUrl?: string | null;
  eyebrow?: string | null;
  date?: string | null;
};

export function ArticleCard({
  href,
  title,
  description,
  imageUrl,
  eyebrow,
  date,
}: ArticleCardProps) {
  return (
    <Link href={href} className="kope-card block overflow-hidden">
      {imageUrl ? (
        <div className="mb-5 overflow-hidden rounded-2xl border border-black/5">
          <img
            src={imageUrl}
            alt=""
            className="aspect-[16/10] w-full object-cover"
            loading="lazy"
          />
        </div>
      ) : null}

      <div className="mb-3 flex flex-wrap items-center gap-3">
        {eyebrow ? (
          <span className="kope-pill kope-pill--ghost">{normalizeLabel(eyebrow)}</span>
        ) : null}
        {date ? <span className="text-sm text-black/55">{formatDate(date)}</span> : null}
      </div>

      <h2 className="mb-3 text-2xl font-semibold tracking-tight text-[#071218]">
        {title}
      </h2>
      {description ? <p className="text-base leading-7 text-black/70">{description}</p> : null}
    </Link>
  );
}
