const PLACEHOLDER_PATTERN = /(\[[^\]]+\])/g;

/** Renders content text and highlights any [placeholder] that still needs replacing. */
export function Text({ children }: { children: string }) {
  return children
    .split(PLACEHOLDER_PATTERN)
    .map((part, index) =>
      part.startsWith("[") ? (
        <span key={index} className="placeholder-text">
          {part}
        </span>
      ) : (
        part
      ),
    );
}
