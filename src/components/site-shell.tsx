import type { ReactNode } from "react";

import { HtmlFragment } from "@/components/html-fragment";
import { getShellFragments } from "@/lib/static-pages";

type SiteShellProps = {
  children: ReactNode;
};

export async function SiteShell({ children }: SiteShellProps) {
  const { globalStylesHtml, headerHtml, footerHtml } = await getShellFragments();

  return (
    <>
      <HtmlFragment html={globalStylesHtml} />
      <div className="page-wrap">
        <HtmlFragment html={headerHtml} />
        <main className="main-wrap is-light">{children}</main>
      </div>
      <HtmlFragment html={footerHtml} />
    </>
  );
}
