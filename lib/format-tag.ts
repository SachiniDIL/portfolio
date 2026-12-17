const specialTagLabels: Record<string, string> = {
  nextjs: "Next.js",
  "tanstack-query": "TanStack Query",
  rag: "RAG",
  "tf-idf": "TF-IDF",
};

export function formatTagLabel(tag: string): string {
  return (
    specialTagLabels[tag.toLowerCase()] ??
    tag
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  );
}
