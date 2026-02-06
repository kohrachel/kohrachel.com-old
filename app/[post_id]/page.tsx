import { BackLink } from "@/app/components/BackLink";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";

const dateTimeFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
});

const formatDate = (value: string) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  const formatted = dateTimeFormat.format(date);
  const hasShortMonth = /^[A-Za-z]{3}\b/.test(formatted);
  const hasPeriod = formatted.startsWith(`${formatted.slice(0, 3)}.`);

  if (hasShortMonth && !hasPeriod) {
    return `${formatted.slice(0, 3)}.${formatted.slice(3)}`;
  }

  return formatted;
};

type PostTagRow = {
  tags?:
    | { name?: string | null }
    | { name?: string | null }[]
    | null
    | undefined;
};

export default async function PostPage({
  params,
}: {
  params: Promise<{ post_id: string }>;
}) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);
  const { post_id } = await params;
  const postId = Number(post_id);

  if (!Number.isFinite(postId)) {
    return (
      <div className="min-h-screen w-screen flex items-center justify-center">
        <p className="text-sm text-black">Invalid post id.</p>
      </div>
    );
  }

  const { data: post } = await supabase
    .from("posts")
    .select(
      "id, created_at, title, description, view_count, posts_tags ( tags ( id, name ) )"
    )
    .eq("id", postId)
    .single();

  if (!post) {
    return (
      <div className="min-h-screen w-screen flex items-center justify-center">
        <p className="text-sm text-black">Post not found.</p>
      </div>
    );
  }

  const tags = (post.posts_tags ?? []).flatMap((postTag: PostTagRow) => {
    const tagsValue = postTag.tags;

    if (Array.isArray(tagsValue)) {
      return tagsValue
        .map((tag) => tag?.name ?? null)
        .filter((tagName): tagName is string => Boolean(tagName));
    }

    if (tagsValue?.name) {
      return [tagsValue.name];
    }

    return [];
  });

  const nextCount = (post.view_count ?? 0) + 1;
  const { data: updatedPost } = await supabase
    .from("posts")
    .update({ view_count: nextCount })
    .eq("id", postId)
    .select("view_count")
    .single();

  const viewCount = updatedPost?.view_count ?? post.view_count ?? 0;

  return (
    <div className="min-h-screen w-screen flex flex-col items-center bg-accent text-black">
      <div className="w-full max-w-3xl px-6 py-12">
        <div className="flex flex-col gap-3">
          <BackLink />
          <h1 className="text-3xl font-semibold">{post.title ?? "Untitled"}</h1>
          <div className="flex flex-row justify-between">
            <p className="text-sm text-black/70">
              {formatDate(post.created_at)}
            </p>
            <p className="text-sm text-black/70">
              {viewCount !== 1 ? `${viewCount} views` : `${viewCount} view`}
            </p>
          </div>
          {tags.length > 0 && (
            <p className="text-sm text-black/70">Tags: {tags.join(", ")}</p>
          )}
          <p className="text-base text-black/85">
            {post.description ?? "No description yet."}
          </p>
        </div>
      </div>
    </div>
  );
}
