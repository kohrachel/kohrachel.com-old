"use client";

import "@/app/types/slate";
import { useCallback, useState } from "react";
import {
  createEditor,
  Descendant,
  Editor,
  Element,
  Transforms,
} from "slate";
import {
  Editable,
  RenderElementProps,
  RenderLeafProps,
  Slate,
  withReact,
} from "slate-react";

type SlateEditorProps = {
  initialContent: Descendant[];
  onChange?: (content: Descendant[]) => void;
};

const EMPTY_VALUE: Descendant[] = [
  { type: "paragraph", children: [{ text: "" }] },
];

export function SlateEditor({ initialContent, onChange }: SlateEditorProps) {
  const [editor] = useState(() => withReact(createEditor()));

  const renderElement = useCallback((props: RenderElementProps) => {
    switch (props.element.type) {
      case "code":
        return <CodeElement {...props} />;
      default:
        return <DefaultElement {...props} />;
    }
  }, []);

  const renderLeaf = useCallback((props: RenderLeafProps) => {
    return <Leaf {...props} />;
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "`" && event.ctrlKey) {
      event.preventDefault();
      toggleCodeBlock(editor);
    } else if (event.metaKey) {
      if (event.key === "b") {
        event.preventDefault();
        toggleMark(editor, "bold");
      } else if (event.key === "i") {
        event.preventDefault();
        toggleMark(editor, "italic");
      }
    }
  };

  const handleChange = (value: Descendant[]) => {
    // Only fire onChange when content actually changes (not just selection)
    const isAstChange = editor.operations.some(
      (op) => op.type !== "set_selection"
    );
    if (isAstChange && onChange) {
      onChange(value);
    }
  };

  const value =
    initialContent.length > 0 ? initialContent : EMPTY_VALUE;

  return (
    <div className="flex flex-col gap-2">
      <Toolbar editor={editor} />
      <div className="min-h-[300px] rounded-lg border border-accent-light/20 overflow-hidden">
        <Slate editor={editor} initialValue={value} onChange={handleChange}>
          <Editable
            renderElement={renderElement}
            renderLeaf={renderLeaf}
            onKeyDown={handleKeyDown}
            placeholder="Start writing..."
            className="p-4 min-h-[300px] focus:outline-none flex flex-col gap-3"
          />
        </Slate>
      </div>
    </div>
  );
}

// --- Toolbar ---

function Toolbar({ editor }: { editor: Editor }) {
  return (
    <div className="flex gap-1">
      <ToolbarButton
        label="B"
        className="font-bold"
        onMouseDown={(e) => {
          e.preventDefault();
          toggleMark(editor, "bold");
        }}
      />
      <ToolbarButton
        label="I"
        className="italic"
        onMouseDown={(e) => {
          e.preventDefault();
          toggleMark(editor, "italic");
        }}
      />
      <ToolbarButton
        label="<>"
        onMouseDown={(e) => {
          e.preventDefault();
          toggleCodeBlock(editor);
        }}
      />
    </div>
  );
}

function ToolbarButton({
  label,
  className = "",
  onMouseDown,
}: {
  label: string;
  className?: string;
  onMouseDown: (e: React.MouseEvent) => void;
}) {
  return (
    <button
      type="button"
      onMouseDown={onMouseDown}
      className={`px-3 py-1 text-sm rounded border border-accent-light/20 hover:bg-accent-light/10 ${className}`}
    >
      {label}
    </button>
  );
}

// --- Renderers ---

function CodeElement({ attributes, children }: RenderElementProps) {
  return (
    <pre
      {...attributes}
      className="w-full bg-black/5 rounded-md border border-black/10 p-3"
    >
      <code>{children}</code>
    </pre>
  );
}

function DefaultElement({ attributes, children }: RenderElementProps) {
  return <p {...attributes}>{children}</p>;
}

function Leaf(props: RenderLeafProps) {
  const { leaf } = props;
  let className = "";

  if (leaf.bold) className += "font-bold ";
  if (leaf.italic) className += "italic ";

  return (
    <span {...props.attributes} className={className}>
      {props.children}
    </span>
  );
}

// --- Editor helpers ---

function isMarkActive(editor: Editor, mark: string) {
  const marks = Editor.marks(editor);
  return marks ? marks[mark as keyof typeof marks] === true : false;
}

function toggleMark(editor: Editor, mark: string) {
  if (isMarkActive(editor, mark)) {
    Editor.removeMark(editor, mark);
  } else {
    Editor.addMark(editor, mark, true);
  }
}

function toggleCodeBlock(editor: Editor) {
  const [match] = Editor.nodes(editor, {
    match: (node) => Element.isElement(node) && node.type === "code",
  });

  Transforms.setNodes(
    editor,
    { type: match ? "paragraph" : "code" },
    {
      match: (node) =>
        Element.isElement(node) && Editor.isBlock(editor, node),
    }
  );
}
