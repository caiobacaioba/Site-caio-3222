import { useId, useState } from "react";

/** Pergunta que abre e fecha, usada na página inicial e nas páginas de atendimento. */
export function Pergunta({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="pergunta">
      <h3>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={id}>
          {q}
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d={open ? "M2 9h14" : "M9 2v14M2 9h14"} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
      </h3>
      <p id={id} hidden={!open}>{a}</p>
    </div>
  );
}
