"use client";

import { SlateEditor } from "@/app/components/SlateEditor";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Descendant } from "slate";

type PostEditorProps = {
  postId?: number;
  initialTitle?: string;
  initialDescription?: string;
  initialContent?: Descendant[];
};

export function PostEditor({
  postId,
  initialTitle = "",
  initialDescription = "",
  initialContent = [],
}: PostEditorProps) {
  const router = useRouter();
  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);
  const [content, setContent] = useState<Descendant[]>(initialContent);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isNew = postId === undefined;

  const handleSave = async () => {
    setError(null);
    setSaving(true);

    const supabase = createClient();

    if (isNew) {
      const { data, error } = await supabase
        .from("posts")
        .insert({ title, description, content })
        .select("id")
        .single();

      if (error) {
        setError(error.message);
        setSaving(false);
        return;
      }

      router.push(`/admin/edit/${data.id}`);
      router.refresh();
    } else {
      const { error } = await supabase
        .from("posts")
        .update({ title, description, content })
        .eq("id", postId);

      if (error) {
        setError(error.message);
        setSaving(false);
        return;
      }

      setSaving(false);
      router.refresh();
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">
          {isNew ? "New Post" : "Edit Post"}
        </h1>
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-4 py-2 rounded-lg bg-accent-light text-background text-sm font-medium hover:opacity-90 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save"}
        </button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Post title"
          className="px-4 py-2 rounded-lg border border-accent-light/20 bg-transparent text-sm focus:outline-none focus:border-accent-light/50"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Description</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Short description"
          className="px-4 py-2 rounded-lg border border-accent-light/20 bg-transparent text-sm focus:outline-none focus:border-accent-light/50"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Content</label>
        <SlateEditor initialContent={content} onChange={setContent} />
      </div>
    </div>
  );
}
