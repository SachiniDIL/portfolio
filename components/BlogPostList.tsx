"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/types";
import { formatTagLabel } from "@/lib/format-tag";

type BlogPostSummary = Pick<
  Post,
  "slug" | "title" | "excerpt" | "coverImage" | "tags" | "publishedAt" | "readingTime"
>;

export default function BlogPostList({ posts }: { posts: BlogPostSummary[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const topics = useMemo(
    () => Array.from(new Set(posts.flatMap((post) => post.tags))).sort(),
    [posts]
  );
  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTopic = !topic || post.tags.includes(topic);
      const searchableText =
        `${post.title} ${post.excerpt} ${post.tags.join(" ")} ${post.tags
          .map(formatTagLabel)
          .join(" ")}`.toLowerCase();
      return matchesTopic && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [posts, query, topic]);

  function clearFilters() {
    setQuery("");
    setTopic("");
  }

  return (
    <section aria-label="Blog posts" className="mt-10">
      <div className="grid gap-4 border-y border-line py-5 sm:grid-cols-[minmax(0,1fr)_minmax(200px,0.45fr)_auto] sm:items-end">
        <label className="block">
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-gold">
            Search articles
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Title, topic, or keyword"
            className="mt-2 min-h-11 w-full border border-line bg-bg2 px-3 text-sm text-paper placeholder:text-muted focus:border-gold"
          />
        </label>
        <label className="block">
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-gold">
            Filter by topic
          </span>
          <select
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            className="mt-2 min-h-11 w-full border border-line bg-bg2 px-3 font-mono text-xs text-paper focus:border-gold"
          >
            <option value="">All topics</option>
            {topics.map((item) => (
              <option key={item} value={item}>
                {formatTagLabel(item)}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={clearFilters}
          disabled={!query && !topic}
          className="inline-flex min-h-11 items-center border border-line px-4 font-mono text-xs uppercase tracking-[0.12em] text-paper transition-colors hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-50"
        >
          Clear
        </button>
      </div>

      <p aria-live="polite" className="mt-4 font-mono text-xs text-muted">
        {filteredPosts.length} of {posts.length} articles
      </p>

      {filteredPosts.length === 0 ? (
        <p className="mt-8 border border-line bg-bg2 p-6 text-sm leading-[1.7] text-body">
          No articles match those filters. Try another keyword or clear the filters.
        </p>
      ) : (
        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <li key={post.slug} className="-ml-px -mt-px">
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col border border-line bg-bg transition-colors duration-300 hover:bg-bg2"
              >
                <div className="relative aspect-[1.91/1] w-full overflow-hidden border-b border-line">
                  <Image
                    src={post.coverImage.url}
                    alt={post.coverImage.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    {new Date(post.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                    {" · "}
                    {post.readingTime} min read
                  </p>
                  <h2 className="display mt-3 text-2xl leading-[1.05] text-paper transition-colors duration-200 group-hover:text-gold">
                    {post.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-[1.7] text-body">{post.excerpt}</p>
                  {post.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs tracking-[0.08em] text-muted">
                      {post.tags.map((tag) => (
                        <span key={tag}>{formatTagLabel(tag)}</span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
