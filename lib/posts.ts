import "server-only";
import { getDb } from "./mongodb";
import type { Post } from "./types";

interface PostDocument {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: Post["coverImage"];
  tags: string[];
  publishedAt: Date;
  updatedAt: Date;
  draft: boolean;
  readingTime: number;
  seo?: Post["seo"];
}

const COLLECTION = "posts";

function serialize(doc: PostDocument): Post {
  return {
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt,
    content: doc.content,
    coverImage: doc.coverImage,
    tags: doc.tags ?? [],
    publishedAt: doc.publishedAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
    draft: doc.draft,
    readingTime: doc.readingTime,
    seo: doc.seo ?? {},
  };
}

// The status-aware reader lets the blog distinguish an empty collection from
// a database outage. Other consumers keep the existing fail-soft behavior.

export async function getAllPostsResult(): Promise<
  { status: "available"; posts: Post[] } | { status: "unavailable"; posts: [] }
> {
  try {
    const db = await getDb();
    const collection = db.collection<PostDocument>(COLLECTION);
    const [totalCount, docs] = await Promise.all([
      collection.countDocuments({}),
      collection.find({ draft: false }).sort({ publishedAt: -1 }).toArray(),
    ]);
    console.log(
      `[blog] getAllPosts (v2, after removing MONGODB_DB): db="${db.databaseName}" totalDocsInCollection=${totalCount} nonDraftReturned=${docs.length}`
    );
    return { status: "available", posts: docs.map(serialize) };
  } catch (err) {
    console.warn("[blog] getAllPosts failed:", (err as Error).message);
    return { status: "unavailable", posts: [] };
  }
}

export async function getAllPosts(): Promise<Post[]> {
  const result = await getAllPostsResult();
  return result.posts;
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const db = await getDb();
    const doc = await db.collection<PostDocument>(COLLECTION).findOne({ slug, draft: false });
    return doc ? serialize(doc) : null;
  } catch (err) {
    console.warn("[blog] getPostBySlug failed:", (err as Error).message);
    return null;
  }
}

export async function getAllSlugs(): Promise<string[]> {
  try {
    const db = await getDb();
    const docs = await db
      .collection<PostDocument>(COLLECTION)
      .find({ draft: false }, { projection: { slug: 1, _id: 0 } })
      .toArray();
    return docs.map((d) => d.slug);
  } catch (err) {
    console.warn("[blog] getAllSlugs failed:", (err as Error).message);
    return [];
  }
}
