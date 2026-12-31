import { useState } from "react";
import { mensagemDeAnuncio, veioDeAnuncio } from "../lib/anuncio";
import { whatsappLink } from "../lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

const contatos = [
  { href: "https://wa.me/5531998879744", label: "WhatsApp", value: "(31) 99887-9744", sub: "Resposta em até 24h" },
  { href: "https://calendar.app.google/cN7tgHSpYenPhZpm8", label: "Agenda online", value: "Escolha um horário", sub: "Agendamento direto pelo Google Agenda" },
  { href: "https://maps.google.com/?cid=10615445199307685573", label: "Consultório em Contagem", value: "Av. João César de Oliveira, 1632", sub: "Eldorado, Contagem – MG. Ver no mapa" },
  { href: "https://instagram.com/psicaioaugusto", label: "Instagram", value: "@psicaioaugusto", sub: "Conteúdo sobre saúde mental" },
  { href: "mailto:psicaioaugusto@gmail.com", label: "E-mail", value: "psicaioaugusto@gmail.com", sub: "Para dúvidas e agendamentos" },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", message: "" });
  const [sent, setSent] = useState(false);

  // There is no backend for this form: it opens WhatsApp with the message pre-filled,
  // so no contact is silently lost.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Olá, Caio! Meu nome é ${form.name.trim()}.\n\n${form.message.trim()}`;
    window.open(whatsappLink(veioDeAnuncio ? mensagemDeAnuncio(text) : text), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section id="contato" className="sec sec-azul">
      <div className="faixa">
        <h2>Dê o primeiro passo hoje</h2>
        <p className="intro">Entre em contato para agendar sua consulta de avaliação. Responderei em até 24 horas.</p>

        <div className="contato">
          <div>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-largo">
              <WhatsAppIcon />
              Agendar pelo WhatsApp
            </a>
            <ul className="contatos">
              {contatos.map((c) => (
                <li key={c.href}>
                  <a href={c.href} target="_blank" rel="noopener noreferrer">
                    <span className="contato-rotulo">{c.label}</span>
                    <strong>{c.value}</strong>
                    <span>{c.sub}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="painel">
            {sent ? (
              <div role="status">
                <h3>Quase lá!</h3>
                <p>
                  Abrimos o WhatsApp com sua mensagem pronta. É só tocar em <strong>enviar</strong> por lá. Responderei em até 24 horas.
                </p>
                <button type="button" onClick={() => setSent(false)} className="elo">
                  O WhatsApp não abriu? Tentar de novo
                </button>
              </div>
            ) : (
              <>
                <h3>Envie uma mensagem</h3>
                <p>
                  Escreva abaixo e a mensagem abre pronta no WhatsApp. Não é preciso detalhar questões pessoais aqui: conversamos com
                  calma na primeira sessão.
                </p>
                <form onSubmit={handleSubmit}>
                  <label htmlFor="c-nome">Nome</label>
                  <input
                    id="c-nome"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Seu nome completo"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <label htmlFor="c-msg">Mensagem</label>
                  <textarea
                    id="c-msg"
                    required
                    rows={5}
                    placeholder="Conte um pouco sobre o que você está buscando..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                  <button type="submit" className="btn btn-largo">Enviar pelo WhatsApp</button>
                </form>
              </>
            )}
          </div>
        </div>

        <div className="mapa">
          <h3>Consultório de psicologia no Eldorado, Contagem</h3>
          <p>
            Av. João César de Oliveira, 1632 – Eldorado, Contagem – MG, 32310-000. Próximo ao Big Shopping. Atendimento com hora marcada.
          </p>
          <iframe
            title="Mapa do consultório do psicólogo Caio Augusto em Contagem"
            src="https://www.google.com/maps?q=Psic%C3%B3logo+Caio+Augusto+CRP+04%2F79361,+Av.+Jo%C3%A3o+C%C3%A9sar+de+Oliveira,+1632+-+Eldorado,+Contagem+-+MG&output=embed"
            width="100%"
            height="340"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
