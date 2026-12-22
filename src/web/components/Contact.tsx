import { useState } from "react";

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
    window.open(`https://wa.me/5531998879744?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section id="contato" className="sec sec-azul">
      <div className="faixa">
        <h2>Dê o primeiro passo hoje</h2>
        <p className="intro">Entre em contato para agendar sua consulta de avaliação. Responderei em até 24 horas.</p>

        <div className="contato">
          <div>
            <a href="https://wa.me/5531998879744" target="_blank" rel="noopener noreferrer" className="btn btn-largo">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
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
