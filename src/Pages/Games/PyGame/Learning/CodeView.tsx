const tokens = /("[^"\n]*"?|'[^'\n]*'?)|(#[^\n]*)|(\bprint\b|\binput\b)|(\b\d+(?:\.\d+)?\b)|([()[\]{}])/g;
const names = ["string", "comment", "command", "number", "bracket"];

export default function CodeView({ code }: { code: string }) {
  const parts = [];
  let end = 0;
  for (const match of code.matchAll(tokens)) {
    parts.push(code.slice(end, match.index));
    const kind = match.slice(1).findIndex((group) => group !== undefined);
    parts.push(
      <span key={match.index} className={`code-${names[kind]}`}>
        {match[0]}
      </span>,
    );
    end = match.index + match[0].length;
  }
  parts.push(code.slice(end));
  return <>{parts}</>;
}
