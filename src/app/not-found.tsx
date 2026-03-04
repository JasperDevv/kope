import { HtmlFragment } from "@/components/html-fragment";
import { getStaticPage } from "@/lib/static-pages";

export default async function NotFound() {
  const page = await getStaticPage("/404");

  if (!page) {
    return (
      <main className="kope-container py-24">
        <h1 className="mb-4 text-4xl font-semibold">Page not found</h1>
        <p>The page you requested could not be found.</p>
      </main>
    );
  }

  return (
    <div className={page.bodyClass || undefined}>
      <HtmlFragment html={page.html} />
    </div>
  );
}
