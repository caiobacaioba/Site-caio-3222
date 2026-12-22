import { services } from "../content/services";

const areas: { title: string; desc: string; slug?: string }[] = [
  {
    title: "Ansiedade",
    desc: "Preocupação excessiva, tensão constante e medo que afetam sua qualidade de vida e relacionamentos.",
    slug: "terapia-para-ansiedade-contagem",
  },
  {
    title: "Depressão",
    desc: "Tristeza persistente, falta de energia e perda de prazer que comprometem o dia a dia e as conexões afetivas.",
  },
  {
    title: "TOC",
    desc: "Pensamentos intrusivos e comportamentos compulsivos que consomem tempo e geram grande sofrimento emocional.",
  },
  {
    title: "Autoestima",
    desc: "Dificuldade em se valorizar, autocrítica excessiva e sensação constante de não ser bom o suficiente.",
  },
  {
    title: "TDAH",
    desc: "Dificuldades de atenção, impulsividade e hiperatividade que impactam a rotina, o trabalho e as relações pessoais.",
  },
  {
    title: "Fobia social",
    desc: "Medo intenso de situações sociais, julgamento alheio e evitação que limita sua vida profissional e pessoal.",
  },
  {
    title: "Estresse",
    desc: "Sobrecarga emocional, dificuldade em desacelerar e sensação de estar sempre no limite da sua capacidade.",
  },
  {
    title: "Desenvolvimento emocional",
    desc: "Autoconhecimento, inteligência emocional e construção de uma vida mais alinhada com seus valores e propósitos.",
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
          {areas.map((a) => {
            const pagina = services.find((s) => s.slug === a.slug);
            return (
              <div key={a.title} className="area">
                <h3>{a.title}</h3>
                <p>
                  {a.desc}
                  {pagina && <> <a href={`/${pagina.slug}`}>Como é a {pagina.menuLabel.toLowerCase()}</a></>}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
