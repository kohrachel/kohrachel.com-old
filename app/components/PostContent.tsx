import type { ContentChunk } from "@/app/types/content";

type PostContentProps = {
  content: ContentChunk[];
};

export function PostContent({ content }: PostContentProps) {
  if (content.length === 0) {
    return <p className="text-base text-accent-light/85">No content yet.</p>;
  }

  return (
    <div className="flex flex-col gap-4">
      {content.map((chunk, index) => {
        switch (chunk.type) {
          case "paragraph":
            return (
              <p key={index} className="text-base text-accent-light/85">
                {chunk.text}
              </p>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
