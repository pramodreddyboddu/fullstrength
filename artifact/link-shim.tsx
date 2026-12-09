import type { AnchorHTMLAttributes } from "react";

// Stand-in for next/link in the single-file artifact build. An artifact can
// only route on a plain "#name", so site paths become hash names:
//   /claude → #claude, /do/make-slides → #do-make-slides,
//   /claude#claude-chat → #claude-chat, / → #home
export function toHash(href: string) {
  if (/^[a-z]+:/i.test(href)) return href;
  const [path, anchor] = href.split("#");
  if (anchor) return `#${anchor}`;
  if (path === "/" || path === "") return "#home";
  if (path.startsWith("/do/")) return `#do-${path.slice(4)}`;
  return `#${path.replace(/^\//, "")}`;
}

export default function Link({
  href,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <a href={toHash(href)} {...rest} />;
}
