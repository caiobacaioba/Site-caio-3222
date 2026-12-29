import { whatsappLink } from "../lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-texto">
        <h1>
          Caio Augusto Ferreira <span className="hero-sub">Psicólogo em Contagem – MG</span>
        </h1>
        <p className="hero-lead">
          Psicoterapia baseada em evidências para ansiedade, autoestima, relacionamentos e desenvolvimento emocional.
          Atendimento presencial no Eldorado, em Contagem, e online para todo o Brasil.
        </p>
        <div className="botoes">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn"><WhatsAppIcon /> Agendar pelo WhatsApp</a>
          <a href="#sobre" className="btn btn-linha">Saiba mais</a>
        </div>
        <p className="hero-crp">Terapia Cognitivo-Comportamental para adolescentes e adultos. CRP 04/79361.</p>
      </div>
      <div className="hero-foto">
        <img src="/caio-retrato.webp" width={1024} height={1024} alt="Caio Augusto Ferreira, psicólogo" fetchPriority="high" />
      </div>
    </section>
  );
}
