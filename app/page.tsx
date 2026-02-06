import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import BlogPostRow, { type BlogPostRowData } from "./components/BlogPostRow";

export default async function App() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: posts } = await supabase
    .from("posts")
    .select(
      "id, created_at, title, description, view_count, posts_tags ( tags ( id, name ) )"
    )
    .order("created_at", { ascending: false });

  const postsWithTags: BlogPostRowData[] = (posts ?? []).map((post) => ({
    id: post.id,
    created_at: post.created_at,
    title: post.title,
    description: post.description,
    view_count: post.view_count,
    tags: (post.posts_tags ?? []).flatMap((postTag) => {
      const tagsValue = postTag.tags as
        | { name?: string | null }
        | { name?: string | null }[]
        | null
        | undefined;

      if (Array.isArray(tagsValue)) {
        return tagsValue
          .map((tag) => tag?.name ?? null)
          .filter((tagName): tagName is string => Boolean(tagName));
      }

      if (tagsValue?.name) {
        return [tagsValue.name];
      }

      return [];
    }),
  }));

  const postsWithUpdatedCounts = postsWithTags;
  return (
    <div className="min-h-screen w-screen flex flex-col">
      {/* TODO: HEADER */}
      <div className="h-12 w-screen flex items-center align-middle sticky top-0 z-10 text-xl font-serif font-semibold p-5 bg-background/50 backdrop-blur-sm border-b border-accent-light">
        rachel koh
      </div>

      {/* TODO: MAIN CONTENT */}
      <div className="h-fit w-screen flex flex-col justify-center items-center align-middle">
        <div
          className="postTable w-full max-w-4xl px-6 py-10 bg-secondary"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) auto",
            columnGap: "2rem",
            rowGap: "2rem",
          }}
        >
          {postsWithUpdatedCounts.map((post) => (
            <BlogPostRow key={post.id} post={post} />
          ))}
        </div>
      </div>

      {/* TODO: FOOTER */}
      <div className="h-16 w-screen flex justify-center items-center align-middle bg-green-300">
        rachel koh / coding stories with matcha stained fingers
      </div>
    </div>
  );
}
