type HtmlFragmentProps = {
  html: string;
  className?: string;
};

export function HtmlFragment({ html, className }: HtmlFragmentProps) {
  if (!html) {
    return null;
  }

  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
