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

  const postsWithUpdatedCounts = await Promise.all(
    postsWithTags.map(async (post) => {
      const nextCount = (post.view_count ?? 0) + 1;
      const { data } = await supabase
        .from("posts")
        .update({ view_count: nextCount })
        .eq("id", post.id)
        .select("view_count")
        .single();

      return {
        ...post,
        view_count: data?.view_count ?? post.view_count,
      };
    })
  );
  return (
    <div className="min-h-screen w-screen flex flex-col">
      {/* TODO: HEADER */}
      <div className="h-16 w-screen flex justify-center items-center align-middle bg-yellow-300 sticky top-0 z-10"></div>

      {/* TODO: MAIN CONTENT */}
      <div className="h-fit w-screen flex flex-col justify-center items-center align-middle bg-accent">
        <div
          className="postTable w-full max-w-4xl px-6 py-10"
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
