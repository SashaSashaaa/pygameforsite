type Piece = { text: string; kind: "plain" | "strong" | "code" | "place" | "alert" };

function parse(value: string): Piece[] {
  return value
    .split(/(\*\*[^*]+\*\*|`[^`]+`|\[\[[^\]]+\]\]|!![^!]+!!)/)
    .filter(Boolean)
    .map((part) => {
      if (part.startsWith("**")) return { text: part.slice(2, -2), kind: "strong" };
      if (part.startsWith("`")) return { text: part.slice(1, -1), kind: "code" };
      if (part.startsWith("[[")) return { text: part.slice(2, -2), kind: "place" };
      if (part.startsWith("!!")) return { text: part.slice(2, -2), kind: "alert" };
      return { text: part, kind: "plain" };
    });
}

export function plainLength(value: string) {
  return parse(value).reduce((total, piece) => total + piece.text.length, 0);
}

export function plainText(value: string) {
  return parse(value)
    .map((piece) => piece.text)
    .join("");
}

export default function RichText({ value, limit = Infinity }: { value: string; limit?: number }) {
  let left = limit;
  return parse(value).map((piece, index) => {
    const visible = piece.text.slice(0, Math.max(0, left));
    left -= piece.text.length;
    if (!visible) return null;
    if (piece.kind === "strong") return <strong key={index}>{visible}</strong>;
    if (piece.kind === "code") return <code key={index}>{visible}</code>;
    return (
      <span key={index} className={piece.kind === "plain" ? undefined : `mark-${piece.kind}`}>
        {visible}
      </span>
    );
  });
}
