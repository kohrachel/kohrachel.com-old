import { PostEditor } from "@/app/components/PostEditor";
import { parseContent } from "@/app/types/content";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ post_id: string }>;
}) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);
  const { post_id } = await params;
  const postId = Number(post_id);

  if (!Number.isFinite(postId)) {
    return <p className="text-sm">Invalid post id.</p>;
  }

  const { data: post } = await supabase
    .from("posts")
    .select("id, title, description, content")
    .eq("id", postId)
    .single();

  if (!post) {
    return <p className="text-sm">Post not found.</p>;
  }

  return (
    <PostEditor
      postId={post.id}
      initialTitle={post.title ?? ""}
      initialDescription={post.description ?? ""}
      initialContent={parseContent(post.content)}
    />
  );
}
