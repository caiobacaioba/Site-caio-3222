import type { ReactNode } from "react";

/**
 * Tiny Markdown renderer for articles. Supports:
 *   ## Título / ### Subtítulo
 *   - item de lista
 *   **negrito**, *itálico* e [link](https://...)
 *   > citação / destaque
 *   parágrafos separados por linha em branco
 */

const text = { fontFamily: "'DM Sans', sans-serif", color: "#334155", fontSize: "1.05rem", lineHeight: 1.85 };

function inline(src: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(src))) {
    if (m.index > last) out.push(src.slice(last, m.index));
    if (m[1]) out.push(<strong key={k++} style={{ color: "#1B3A6B" }}>{m[1]}</strong>);
    else if (m[2]) out.push(<em key={k++}>{m[2]}</em>);
    else {
      const external = /^https?:/.test(m[4]);
      out.push(
        <a key={k++} href={m[4]} style={{ color: "#1B3A6B", textDecoration: "underline" }}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {m[3]}
        </a>
      );
    }
    last = re.lastIndex;
  }
  if (last < src.length) out.push(src.slice(last));
  return out;
}

export function Markdown({ source }: { source: string }) {
  const blocks = source.trim().split(/\n\s*\n/);
  return (
    <>
      {blocks.map((block, i) => {
        const b = block.trim();
        if (b.startsWith("### ")) {
          return <h3 key={i} style={{ fontFamily: "'Playfair Display', serif", color: "#1B3A6B", fontSize: "1.3rem", margin: "2rem 0 0.75rem" }}>{inline(b.slice(4))}</h3>;
        }
        if (b.startsWith("## ")) {
          return <h2 key={i} style={{ fontFamily: "'Playfair Display', serif", color: "#1B3A6B", fontSize: "1.65rem", margin: "2.5rem 0 1rem" }}>{inline(b.slice(3))}</h2>;
        }
        if (b.startsWith("> ")) {
          return (
            <blockquote key={i} style={{ ...text, margin: "1.75rem 0", padding: "1.25rem 1.5rem", background: "#F4F8FB", borderLeft: "4px solid #7BAFC9", borderRadius: "0 1rem 1rem 0" }}>
              {inline(b.split("\n").map((l) => l.replace(/^>\s?/, "")).join(" "))}
            </blockquote>
          );
        }
        if (b.startsWith("- ")) {
          return (
            <ul key={i} style={{ ...text, paddingLeft: "1.4rem", margin: "0 0 1.25rem", listStyle: "disc" }}>
              {b.split("\n").map((l, j) => <li key={j} style={{ marginBottom: "0.4rem" }}>{inline(l.replace(/^-\s+/, ""))}</li>)}
            </ul>
          );
        }
        return <p key={i} style={{ ...text, margin: "0 0 1.25rem" }}>{inline(b.replace(/\n/g, " "))}</p>;
      })}
    </>
  );
}
