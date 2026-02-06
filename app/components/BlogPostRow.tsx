import Link from "next/link";

type BlogPostRowData = {
  id: number;
  created_at: string;
  title: string | null;
  description: string | null;
  view_count: number | null;
  tags: string[];
};

type BlogPostRowProps = {
  post: BlogPostRowData;
};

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

export default function BlogPostRow({ post }: BlogPostRowProps) {
  const tagsLabel = post.tags.length ? post.tags.join(", ") : "No tags";

  return (
    <div className="grid grid-cols-subgrid grid-rows-[repeat(3,auto)] col-span-full gap-y-2 pb-6 text-sm text-black">
      <div className="text-lg font-semibold">
        <Link className="hover:underline" href={`/${post.id}`}>
          {post.title ?? "Untitled"}
        </Link>
      </div>
      <div className="text-right">{formatDate(post.created_at)}</div>

      <div className="text-black/80">
        {post.description ?? "No description yet."}
      </div>
      <div className="text-right">{post.view_count ?? 0} views</div>

      <div className="text-black/70">{tagsLabel}</div>
    </div>
  );
}

export type { BlogPostRowData };
