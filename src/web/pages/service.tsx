import { useEffect, useState } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Markdown } from "../components/Markdown";
import { ArticleCard } from "../components/ArticleCard";
import { services, type Service } from "../content/services";
import { articles } from "../content/articles";
import { applyPageMeta, SITE_URL } from "../lib/seo";

const WHATSAPP = "https://wa.me/5531998879744";
const AGENDA = "https://calendar.app.google/cN7tgHSpYenPhZpm8";
const MAPS = "https://maps.google.com/?cid=10615445199307685573";
const sans = "'DM Sans', sans-serif";
const serif = "'Playfair Display', serif";

const PROVIDER = {
  "@type": ["Psychologist", "MedicalBusiness"],
  "@id": `${SITE_URL}/#consultorio`,
  name: "Caio Augusto Ferreira – Psicólogo",
  url: `${SITE_URL}/`,
  telephone: "+55-31-99887-9744",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. João César de Oliveira, 1632",
    addressLocality: "Contagem",
    addressRegion: "MG",
    postalCode: "32310-000",
    addressCountry: "BR",
  },
};

function whatsappFor(s: Service) {
  const msg = `Olá, Caio! Vi a página "${s.menuLabel}" no seu site e gostaria de saber sobre horários.`;
  return `${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

function Buttons({ s, dark }: { s: Service; dark?: boolean }) {
  return (
    <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
      <a href={whatsappFor(s)} target="_blank" rel="noopener noreferrer"
        style={{ background: dark ? "#fff" : "#1B3A6B", color: dark ? "#1B3A6B" : "#fff", padding: "0.95rem 1.8rem", borderRadius: "3rem", fontFamily: sans, fontWeight: 600, textDecoration: "none" }}>
        Falar no WhatsApp
      </a>
      <a href={AGENDA} target="_blank" rel="noopener noreferrer"
        style={{ color: dark ? "#fff" : "#1B3A6B", padding: "0.95rem 1.8rem", borderRadius: "3rem", border: `2px solid ${dark ? "rgba(255,255,255,0.6)" : "#1B3A6B"}`, fontFamily: sans, fontWeight: 500, textDecoration: "none" }}>
        Ver horários disponíveis
      </a>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ border: "1px solid #d0e4ef", borderRadius: "1rem", background: "#fff", marginBottom: "0.75rem" }}>
      <button onClick={() => setOpen(!open)} aria-expanded={open}
        style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", padding: "1.1rem 1.4rem", background: "none", border: "none", cursor: "pointer", textAlign: "left", fontFamily: sans, fontSize: "1rem", fontWeight: 600, color: "#1B3A6B" }}>
        {q}
        <span aria-hidden style={{ fontSize: "1.4rem", color: "#7BAFC9", transform: open ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
      </button>
      {open && <p style={{ fontFamily: sans, color: "#334155", lineHeight: 1.75, padding: "0 1.4rem 1.2rem", margin: 0 }}>{a}</p>}
    </div>
  );
}

export function makeServicePage(s: Service) {
  return function ServicePage() {
    useEffect(() => {
      window.scrollTo(0, 0);
      const url = `${SITE_URL}/${s.slug}`;
      applyPageMeta({
        title: s.seoTitle,
        description: s.description,
        path: `/${s.slug}`,
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: `${s.h1} ${s.h1Accent}`,
              serviceType: s.serviceType,
              description: s.description,
              url,
              provider: PROVIDER,
              areaServed: s.areaServed.map((name) => ({ "@type": "Place", name })),
            },
            {
              "@type": "FAQPage",
              mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: s.menuLabel, item: url },
              ],
            },
          ],
        },
      });
    }, []);

    const related = s.relatedArticles.map((slug) => articles.find((a) => a.slug === slug)).filter((a) => !!a);
    const others = services.filter((o) => o.slug !== s.slug);

    return (
      <>
        <Navbar />
        <main>
          {/* Hero */}
          <section style={{ position: "relative", overflow: "hidden", background: "linear-gradient(160deg, #B8D4E3 0%, #cce0ed 50%, #daeaf5 100%)", padding: "9rem 1.5rem 4.5rem" }}>
            <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(27,58,107,0.07) 1.5px, transparent 1.5px)", backgroundSize: "40px 40px" }} />
            <div style={{ position: "relative", maxWidth: 900, margin: "0 auto" }}>
              <nav aria-label="Trilha de navegação" style={{ fontFamily: sans, fontSize: "0.85rem", color: "#1B3A6B", opacity: 0.75, marginBottom: "1.5rem" }}>
                <a href="/" style={{ color: "#1B3A6B", textDecoration: "none" }}>Início</a> / {s.menuLabel}
              </nav>
              <span style={{ display: "inline-block", fontFamily: sans, fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#1B3A6B", border: "1px solid rgba(27,58,107,0.15)", background: "rgba(27,58,107,0.08)", padding: "0.4rem 1rem", borderRadius: "2rem", marginBottom: "1.5rem" }}>
                {s.eyebrow}
              </span>
              <h1 style={{ fontFamily: serif, fontSize: "clamp(2.2rem, 5vw, 3.4rem)", fontWeight: 700, color: "#1B3A6B", lineHeight: 1.15, marginBottom: "1.5rem" }}>
                {s.h1} <em style={{ color: "#0F2547" }}>{s.h1Accent}</em>
              </h1>
              <p style={{ fontFamily: sans, fontSize: "1.15rem", color: "#334155", lineHeight: 1.75, maxWidth: 700, marginBottom: "2rem" }}>{s.lead}</p>
              <Buttons s={s} />
              <p style={{ fontFamily: sans, fontSize: "0.85rem", color: "#1B3A6B", opacity: 0.8, marginTop: "1.5rem" }}>
                Caio Augusto Ferreira · Psicólogo · CRP 04/79361
              </p>
            </div>
          </section>

          {/* Facts */}
          <section style={{ background: "#F4F8FB", padding: "0 1.5rem" }}>
            <div style={{ maxWidth: 900, margin: "0 auto", transform: "translateY(-2rem)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0.75rem" }}>
              {s.facts.map((f) => (
                <div key={f.label} style={{ background: "#fff", border: "1px solid #e2eef5", borderRadius: "1rem", padding: "1rem 1.2rem", boxShadow: "0 8px 24px rgba(15,37,71,0.06)" }}>
                  <div style={{ fontFamily: sans, fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#7BAFC9", marginBottom: "0.3rem" }}>{f.label}</div>
                  <div style={{ fontFamily: sans, fontSize: "0.98rem", fontWeight: 600, color: "#1B3A6B", lineHeight: 1.35 }}>{f.value}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Content */}
          <section style={{ background: "#F4F8FB", padding: "1rem 1.5rem 4rem" }}>
            <article style={{ maxWidth: 760, margin: "0 auto" }}>
              <Markdown source={s.content} />
            </article>
          </section>

          {/* FAQ */}
          <section style={{ background: "#fff", padding: "4.5rem 1.5rem" }}>
            <div style={{ maxWidth: 760, margin: "0 auto" }}>
              <h2 style={{ fontFamily: serif, fontSize: "clamp(1.6rem, 3vw, 2.1rem)", color: "#1B3A6B", marginBottom: "1.75rem" }}>Perguntas frequentes</h2>
              {s.faqs.map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
            </div>
          </section>

          {/* CTA */}
          <section style={{ background: "linear-gradient(160deg, #1B3A6B 0%, #0F2547 100%)", padding: "4.5rem 1.5rem" }}>
            <div style={{ maxWidth: 760, margin: "0 auto" }}>
              <h2 style={{ fontFamily: serif, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: "#fff", lineHeight: 1.25, marginBottom: "1rem" }}>
                Vamos <em style={{ color: "#B8D4E3" }}>conversar?</em>
              </h2>
              <p style={{ fontFamily: sans, color: "#daeaf5", lineHeight: 1.75, marginBottom: "1.75rem" }}>
                Atendimento com hora marcada, presencial na{" "}
                <a href={MAPS} target="_blank" rel="noopener noreferrer" style={{ color: "#fff", fontWeight: 600 }}>Av. João César de Oliveira, 1632, Eldorado, Contagem – MG</a>{" "}
                e online por videochamada.
              </p>
              <Buttons s={s} dark />
            </div>
          </section>

          {/* Related */}
          <section style={{ background: "#fff", padding: "4.5rem 1.5rem 5rem" }}>
            <div style={{ maxWidth: 1000, margin: "0 auto" }}>
              {related.length > 0 && (
                <>
                  <h2 style={{ fontFamily: serif, fontSize: "1.6rem", color: "#1B3A6B", marginBottom: "1.75rem" }}>Artigos relacionados</h2>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem", marginBottom: "3.5rem" }}>
                    {related.map((a) => <ArticleCard key={a.slug} article={a} />)}
                  </div>
                </>
              )}
              <h2 style={{ fontFamily: serif, fontSize: "1.6rem", color: "#1B3A6B", marginBottom: "1.25rem" }}>Outros atendimentos</h2>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                {others.map((o) => (
                  <a key={o.slug} href={`/${o.slug}`}
                    style={{ fontFamily: sans, fontWeight: 500, color: "#1B3A6B", background: "#F4F8FB", border: "1px solid #d0e4ef", padding: "0.75rem 1.3rem", borderRadius: "2rem", textDecoration: "none" }}>
                    {o.menuLabel} →
                  </a>
                ))}
              </div>
              <p style={{ fontFamily: sans, fontSize: "0.82rem", color: "#94A3B8", lineHeight: 1.7, marginTop: "3rem" }}>
                Se você estiver em sofrimento intenso ou pensando em se machucar, procure ajuda imediatamente:
                CVV, ligação gratuita no 188 (24 horas) ou cvv.org.br; em emergências, SAMU 192.
              </p>
            </div>
          </section>
        </main>
        <Footer />
      </>
    );
  };
}
