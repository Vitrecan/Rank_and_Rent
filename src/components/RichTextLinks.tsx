import Link from "next/link";
import type { ReactNode } from "react";

const TOKEN_PATTERN = /(\[\[(?:service|location):[^|\]]+\|[^\]]+\]\])/g;
const SINGLE_TOKEN = /^\[\[(service|location):([^|\]]+)\|([^\]]+)\]\]$/;

export function renderLinkedParagraph(text: string): ReactNode[] {
  const parts = text.split(TOKEN_PATTERN);
  return parts.map((part, index) => {
    const match = part.match(SINGLE_TOKEN);
    if (!match) {
      return part;
    }
    const [, kind, slug, label] = match;
    const href = kind === "service" ? `/services/${slug}` : `/areas/${slug}`;
    return (
      <Link
        key={`${slug}-${index}`}
        href={href}
        className="font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
      >
        {label}
      </Link>
    );
  });
}
