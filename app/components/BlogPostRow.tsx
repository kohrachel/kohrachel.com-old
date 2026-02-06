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
    <div className="grid grid-cols-subgrid grid-rows-[repeat(3,auto)] col-span-full text-sm rounded-3xl gap-y-2 p-8 border border-accent-light">
      <div className="text-2xl font-semibold flex flex-row justify-between items-center">
        <Link className="hover:underline" href={`/${id}`}>
          {title}
        </Link>
        <span className="text-right font-handwritten font-bold text-4xl">
          {formatDate(created_at)}
        </span>
      </div>

      <div className="h-fit text-accent-light/80 flex flex-row justify-between">
        {description}
        <span className="text-right min-w-fit">{view_count} views</span>
      </div>

      {tags.length > 0 && (
        <div className="text-accent-light/70">{tags.join(", ")}</div>
      )}
    </div>
  );
}

export type { BlogPostRowData };
