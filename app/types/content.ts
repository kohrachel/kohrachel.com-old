export type ParagraphChunk = {
  type: "paragraph";
  text: string;
};

// Add future chunk types to this union (e.g. ImageChunk, CodeChunk, HeadingChunk)
export type ContentChunk = ParagraphChunk;

export function isParagraphChunk(chunk: ContentChunk): chunk is ParagraphChunk {
  return chunk.type === "paragraph";
}

export function parseContent(raw: unknown): ContentChunk[] {
  if (!Array.isArray(raw)) return [];

  return raw.filter(
    (item): item is ContentChunk =>
      typeof item === "object" &&
      item !== null &&
      "type" in item &&
      typeof item.type === "string"
  );
}
