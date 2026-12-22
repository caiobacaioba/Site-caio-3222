const detalhes = [
  {
    title: "Sessões individuais",
    desc: "Atendimento exclusivamente focado em você: suas necessidades, seus objetivos, seu ritmo. Sem julgamentos, com total atenção.",
  },
  {
    title: "Terapia baseada em evidências",
    desc: "Técnicas com comprovação científica, especialmente da Terapia Cognitivo-Comportamental. Objetivos definidos em conjunto e acompanhamento do progresso ao longo do processo.",
  },
  {
    title: "Sigilo",
    desc: "Absoluta confidencialidade em todos os atendimentos. Tudo o que é compartilhado em sessão permanece protegido, conforme o Código de Ética Profissional.",
  },
];

export function HowItWorks() {
  return (
    <section id="tratamento" className="sec sec-clara">
      <div className="faixa">
        <h2>O tratamento do jeito que funciona para você</h2>
        <p className="intro">
          Cada pessoa tem um percurso único. Por isso, o atendimento é estruturado para se adaptar às suas necessidades, e não o contrário.
        </p>

        <div className="modos">
          <div className="modo modo-escuro">
            <h3>Presencial</h3>
            <p>
              Consultas em ambiente acolhedor, pensado para seu conforto e privacidade. Um espaço onde você pode ser quem realmente é.
            </p>
            <p className="modo-onde">No Eldorado, em Contagem</p>
          </div>
          <div className="modo">
            <h3>Online</h3>
            <p>
              Sessões por videochamada com a mesma qualidade e sigilo do consultório presencial. Flexibilidade para você cuidar da
              saúde mental de qualquer lugar.
            </p>
            <p className="modo-onde">Para todo o Brasil</p>
          </div>
        </div>

        <div className="linhas">
          {detalhes.map((d) => (
            <div key={d.title} className="linha">
              <h3>{d.title}</h3>
              <p>{d.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
