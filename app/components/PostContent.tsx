import type { Descendant } from "slate";

type PostContentProps = {
  content: Descendant[];
};

type SlateText = {
  text: string;
  bold?: boolean;
  italic?: boolean;
};

type SlateElement = {
  type?: string;
  children: (SlateText | SlateElement)[];
  level?: number;
};

function renderText(node: SlateText, index: number) {
  let el: React.ReactNode = node.text;

  if (node.bold) {
    el = <strong key={`b-${index}`}>{el}</strong>;
  }
  if (node.italic) {
    el = <em key={`i-${index}`}>{el}</em>;
  }

  return <span key={index}>{el}</span>;
}

function renderNode(node: Descendant, index: number) {
  // Text node
  if ("text" in node) {
    return renderText(node as SlateText, index);
  }

  const element = node as SlateElement;
  const children = element.children.map((child, i) =>
    renderNode(child as Descendant, i)
  );

  switch (element.type) {
    case "code":
      return (
        <pre
          key={index}
          className="w-full bg-black/5 rounded-md border border-black/10 p-3"
        >
          <code>{children}</code>
        </pre>
      );
    case "heading":
      return (
        <h2 key={index} className="text-xl font-semibold">
          {children}
        </h2>
      );
    case "paragraph":
    default:
      return (
        <p key={index} className="text-base text-accent-light/85">
          {children}
        </p>
      );
  }
}

export function PostContent({ content }: PostContentProps) {
  if (content.length === 0) {
    return <p className="text-base text-accent-light/85">No content yet.</p>;
  }

  return (
    <div className="flex flex-col gap-4">
      {content.map((node, index) => renderNode(node, index))}
    </div>
  );
}
