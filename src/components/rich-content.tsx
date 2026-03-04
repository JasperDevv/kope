import { sanitizeRichHtml } from "@/lib/html";

type RichContentProps = {
  html?: string | null;
  className?: string;
};

export function RichContent({ html, className }: RichContentProps) {
  if (!html) {
    return null;
  }

  return (
    <div
      className={className ? `kope-prose ${className}` : "kope-prose"}
      dangerouslySetInnerHTML={{ __html: sanitizeRichHtml(html) }}
    />
  );
}
