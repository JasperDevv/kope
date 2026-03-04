import sanitizeHtml from "sanitize-html";

export function sanitizeRichHtml(html?: string | null) {
  return sanitizeHtml(html || "", {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat([
      "img",
      "h1",
      "h2",
      "figure",
      "figcaption",
      "iframe",
      "video",
      "source",
      "span",
    ]),
    allowedAttributes: {
      "*": ["class", "style", "id", "target", "rel", "data-*", "aria-*"],
      a: ["href", "name", "target", "rel"],
      img: ["src", "srcset", "alt", "width", "height", "loading", "sizes"],
      iframe: ["src", "title", "allow", "allowfullscreen", "frameborder"],
      source: ["src", "type"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel", "data"],
    allowedIframeHostnames: [
      "www.youtube.com",
      "player.vimeo.com",
      "youtube.com",
      "www.loom.com",
    ],
  });
}

export function stripHtml(html?: string | null) {
  return sanitizeHtml(html || "", {
    allowedTags: [],
    allowedAttributes: {},
  }).trim();
}
