"use client";

import { useEffect, useState } from "react";

interface TocItem {
  id: string;
  title: string;
}

export default function ArticleTableOfContents({ contentId }: { contentId: string }) {
  const [items, setItems] = useState<TocItem[]>([]);

  useEffect(() => {
    const content = document.getElementById(contentId);
    if (!content) return;

    setItems(
      Array.from(content.querySelectorAll<HTMLElement>("h2[id]")).map((heading) => ({
        id: heading.id,
        title: heading.textContent?.replace(/\s+/g, " ").trim() ?? "",
      }))
    );
  }, [contentId]);

  if (items.length < 4) return null;

  return (
    <details className="mt-8 border border-line bg-bg2 p-5">
      <summary className="min-h-11 cursor-pointer font-mono text-xs uppercase tracking-[0.15em] text-gold">
        On this page ({items.length} sections)
      </summary>
      <nav aria-label="Article contents">
        <ol className="mt-3 space-y-2 border-l border-line pl-4">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="inline-flex min-h-9 items-center text-sm leading-[1.5] text-body transition-colors hover:text-gold"
              >
                {item.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  );
}
