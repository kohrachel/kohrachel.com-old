import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import Link from "next/link";

export default async function AdminDashboard() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: posts } = await supabase
    .from("posts")
    .select("id, title, created_at")
    .order("created_at", { ascending: false });

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Posts</h1>
        <Link
          href="/admin/new"
          className="px-4 py-2 rounded-lg bg-accent-light text-background text-sm font-medium hover:opacity-90"
        >
          New post
        </Link>
      </div>

      {!posts || posts.length === 0 ? (
        <p className="text-sm text-accent-light/70">No posts yet.</p>
      ) : (
        <div className="flex flex-col divide-y divide-accent-light/10">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/admin/edit/${post.id}`}
              className="flex items-center justify-between py-3 hover:opacity-80"
            >
              <span className="text-sm font-medium">
                {post.title ?? "Untitled"}
              </span>
              <span className="text-sm text-accent-light/50">
                {new Date(post.created_at).toLocaleDateString()}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
