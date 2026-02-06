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

const DEFAULT_POST = {
  id: -1,
  created_at: "",
  title: "[Untitled]",
  description: "[No description yet.]",
  view_count: 0,
  tags: [],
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
  const { id, title, created_at, description, view_count, tags } = {
    ...DEFAULT_POST,
    ...Object.fromEntries(Object.entries(post).filter(([, v]) => v != null)),
  };

  return (
    <div className="grid grid-cols-[4fr_1fr] grid-rows-[auto_auto_auto] gap-y-2 text-sm rounded-3xl p-8 border border-accent-light">
      <div className="text-2xl font-semibold bg-red-400">
        <Link className="hover:underline" href={`/${id}`}>
          {title}
        </Link>
      </div>
      <div className="text-right font-handwritten font-bold text-4xl bg-blue-400">
        {formatDate(created_at)}
      </div>

      <div className="text-accent-light/80 bg-green-400">{description}</div>
      <div className="text-right text-accent-light/80 bg-yellow-400">
        {view_count} views
      </div>

      {tags.length > 0 && (
        <div className="col-span-2 text-accent-light/70 bg-purple-400">
          {tags.join(", ")}
        </div>
      )}
    </div>
  );
}

export type { BlogPostRowData };
