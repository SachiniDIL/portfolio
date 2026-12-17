import type { Metadata } from "next";
import BlogPostList from "@/components/BlogPostList";
import { getAllPostsResult } from "@/lib/posts";
import { site } from "@/lib/site";

export const revalidate = 3600;

const description = "Notes on building software — real projects, real tradeoffs.";

export const metadata: Metadata = {
  title: `The Log — ${site.name}`,
  description,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `The Log — ${site.name}`,
    description,
    url: `${site.url}/blog`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `The Log — ${site.name}`,
    description,
  },
};

export default async function BlogIndexPage() {
  const result = await getAllPostsResult();

  return (
    <main
      id="main"
      className="min-h-screen px-[6vw] pb-[110px] pt-[calc(56px+70px)] md:pt-[calc(56px+110px)]"
    >
      <p className="eyebrow-dot flex items-center gap-2.5 font-mono text-[13px] tracking-[0.25em] text-gold">
        The Log
      </p>
      <h1 className="display mt-6 text-[clamp(48px,10vw,120px)] leading-[0.88]">
        Field
        <br />
        notes.
      </h1>

      {result.status === "unavailable" ? (
        <p role="status" className="mt-14 max-w-[520px] font-mono text-sm leading-[1.8] text-body">
          The Log is temporarily unavailable. Please try again in a little while.
        </p>
      ) : result.posts.length === 0 ? (
        <p className="mt-14 max-w-[520px] font-mono text-sm leading-[1.8] text-body">
          Nothing published yet — check back soon.
        </p>
      ) : (
        <BlogPostList
          posts={result.posts.map(
            ({ slug, title, excerpt, coverImage, tags, publishedAt, readingTime }) => ({
              slug,
              title,
              excerpt,
              coverImage,
              tags,
              publishedAt,
              readingTime,
            })
          )}
        />
      )}
    </main>
  );
}
