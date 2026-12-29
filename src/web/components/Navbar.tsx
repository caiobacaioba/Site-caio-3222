import { useState } from "react";
import { whatsappLink } from "../lib/whatsapp";
import { BrainLogo } from "./BrainLogo";
import { WhatsAppIcon } from "./WhatsAppIcon";

// Links start with "/" so they also work from the article pages.
const navLinks = [
  { label: "Sobre", href: "/#sobre" },
  { label: "Tratamento", href: "/#tratamento" },
  { label: "Abordagem", href: "/#abordagem" },
  { label: "Áreas", href: "/#areas" },
  { label: "Artigos", href: "/artigos" },
  { label: "Contato", href: "/#contato" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "#fff",
        borderBottom: "1px solid #d0e4ef",
        padding: "0 1.5rem",
      }}
    >
      <div style={{ maxWidth: 1160, margin: "0 auto", display: "flex", alignItems: "center", gap: "0.75rem", height: 72 }}>
        {/* Logo */}
        <a href="/" style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginRight: "auto", textDecoration: "none" }}>
          <BrainLogo size={44} />
          <div>
            <div style={{ fontFamily: "var(--fonte-titulo)", fontWeight: 600, fontSize: "1rem", color: "#1B3A6B", lineHeight: 1.2 }}>
              Caio Augusto
            </div>
            <div style={{ fontFamily: "var(--fonte-texto)", fontSize: "0.875rem", color: "#2F6A8A" }}>
              Psicólogo
            </div>
          </div>
        </a>

        {/* Links em telas largas */}
        <div className="nav-links">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                fontFamily: "var(--fonte-texto)",
                fontSize: "0.95rem",
                color: "#334155",
                textDecoration: "none",
                fontWeight: 500,
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#1B3A6B")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#334155")}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="nav-zap" aria-label="Falar no WhatsApp">
          <WhatsAppIcon size={20} />
          <span>WhatsApp</span>
        </a>

        {/* Botão do menu em celular e tablet */}
        <button
          className="nav-abrir"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div style={{ width: 24, height: 2, background: "#1B3A6B", marginBottom: 5, borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
          <div style={{ width: 24, height: 2, background: "#1B3A6B", marginBottom: 5, borderRadius: 2, opacity: menuOpen ? 0 : 1, transition: "opacity 0.3s" }} />
          <div style={{ width: 24, height: 2, background: "#1B3A6B", borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="nav-menu" style={{
          background: "rgba(255,255,255,0.98)",
          borderTop: "1px solid #d0e4ef",
          padding: "1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.25rem",
        }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{ fontFamily: "var(--fonte-texto)", fontSize: "1rem", color: "#1B3A6B", textDecoration: "none", fontWeight: 500 }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/#contato"
            onClick={() => setMenuOpen(false)}
            style={{ background: "#1B3A6B", color: "#fff", padding: "0.8rem 1.5rem", borderRadius: "2rem", fontFamily: "var(--fonte-texto)", fontSize: "0.95rem", fontWeight: 500, textDecoration: "none", textAlign: "center" }}
          >
            Agendar atendimento
          </a>
        </div>
      )}
    </nav>
  );
}
