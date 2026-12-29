const areas: { title: string; desc: string; slug: string; link: string }[] = [
  {
    title: "Ansiedade",
    desc: "Preocupação excessiva, tensão constante e medo que afetam sua qualidade de vida e relacionamentos.",
    slug: "terapia-para-ansiedade-contagem",
    link: "Como funciona o tratamento da ansiedade",
  },
  {
    title: "Depressão",
    desc: "Tristeza persistente, falta de energia e perda de prazer que comprometem o dia a dia e as conexões afetivas.",
    slug: "terapia-para-depressao-contagem",
    link: "Como funciona o tratamento da depressão",
  },
  {
    title: "TOC",
    desc: "Pensamentos intrusivos e comportamentos compulsivos que consomem tempo e geram grande sofrimento emocional.",
    slug: "terapia-para-toc-contagem",
    link: "Como funciona o tratamento do TOC",
  },
  {
    title: "Autoestima",
    desc: "Dificuldade em se valorizar, autocrítica excessiva e sensação constante de não ser bom o suficiente.",
    slug: "terapia-para-autoestima-contagem",
    link: "Como funciona a terapia para autoestima",
  },
  {
    title: "TDAH",
    desc: "Dificuldades de atenção, impulsividade e hiperatividade que impactam a rotina, o trabalho e as relações pessoais.",
    slug: "terapia-para-tdah-contagem",
    link: "Como funciona o tratamento do TDAH",
  },
  {
    title: "Fobia social",
    desc: "Medo intenso de situações sociais, julgamento alheio e evitação que limita sua vida profissional e pessoal.",
    slug: "terapia-para-fobia-social-contagem",
    link: "Como funciona o tratamento da fobia social",
  },
  {
    title: "Estresse",
    desc: "Sobrecarga emocional, dificuldade em desacelerar e sensação de estar sempre no limite da sua capacidade.",
    slug: "terapia-para-estresse-contagem",
    link: "Como funciona o tratamento do estresse",
  },
  {
    title: "Insônia",
    desc: "Dificuldade para pegar no sono, continuar dormindo ou descansar, com cansaço e irritação no dia seguinte.",
    slug: "terapia-para-insonia-contagem",
    link: "Como funciona o tratamento da insônia",
  },
  {
    title: "Desenvolvimento emocional",
    desc: "Autoconhecimento, inteligência emocional e construção de uma vida mais alinhada com seus valores e propósitos.",
    slug: "terapia-para-desenvolvimento-emocional-contagem",
    link: "Como funciona a terapia para desenvolvimento emocional",
  },
  {
    title: "Adolescência",
    desc: "Atendimento a partir de 12 anos, com participação da família e respeito ao sigilo do adolescente.",
    slug: "psicologo-para-adolescentes-contagem",
    link: "Como funciona a terapia para adolescentes",
  },
];

export function Areas() {
  return (
    <section id="areas" className="sec">
      <div className="faixa">
        <h2>Posso ajudar com o que você enfrenta</h2>
        <p className="intro">
          Cada desafio emocional é único. Abaixo estão algumas das principais questões que trabalho em psicoterapia.
        </p>
        <div className="areas">
          {areas.map((a) => (
            <div key={a.title} className="area">
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
              <p><a href={`/${a.slug}`}>{a.link}</a></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
