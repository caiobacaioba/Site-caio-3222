const partes = [
  {
    title: "Pensamentos",
    desc: "Identificar padrões de pensamento automáticos que geram sofrimento e aprender a questioná-los com base em evidências reais.",
  },
  {
    title: "Emoções",
    desc: "Compreender e regular as emoções sem suprimi-las, desenvolvendo tolerância ao desconforto e respostas mais adaptativas.",
  },
  {
    title: "Comportamentos",
    desc: "Modificar padrões comportamentais que perpetuam sofrimento, substituindo-os por ações alinhadas aos seus valores e objetivos.",
  },
  {
    title: "Autonomia",
    desc: "O objetivo final é que você se torne o seu próprio terapeuta, capaz de lidar com os desafios da vida com clareza e equilíbrio.",
  },
];

/** Desenho do modelo cognitivo: pensamento, emoção e comportamento se influenciam. */
function ModeloCognitivo() {
  const ponta = "M-9 -8L2 0L-9 8";
  return (
    <svg className="modelo" viewBox="-30 20 560 350" role="img" aria-label="Pensamentos, emoções e comportamentos influenciam uns aos outros">
      <g fill="none" stroke="#1B3A6B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M318 92C376 128 410 184 416 262" />
        <path d="M318 340C282 352 238 352 202 340" />
        <path d="M104 262C110 184 144 128 202 92" />
        <path d={ponta} transform="translate(416 264) rotate(88)" />
        <path d={ponta} transform="translate(200 340) rotate(198)" />
        <path d={ponta} transform="translate(204 90) rotate(-32)" />
      </g>
      <g fill="#0F2547" fontFamily="'Playfair Display', serif" fontWeight="700" fontSize="31" textAnchor="middle">
        <text x="260" y="62">Pensamentos</text>
        <text x="416" y="318">Emoções</text>
        <text x="106" y="318">Comportamentos</text>
      </g>
    </svg>
  );
}

export function Approach() {
  return (
    <section id="abordagem" className="sec sec-azul">
      <div className="faixa">
        <div className="duas duas-meio">
          <div className="texto">
            <h2>Terapia Cognitivo-Comportamental</h2>
            <p>
              A TCC é uma das abordagens mais estudadas e eficazes da psicologia moderna, e orienta minha prática clínica.
              É estruturada, prática e orientada para objetivos concretos na sua vida cotidiana.
            </p>
            <p>
              Diferente de abordagens puramente introspectivas, a TCC trabalha a partir do presente: identifica o que mantém o
              sofrimento e desenvolve estratégias reais para transformá-lo.
            </p>
            <p>
              Milhares de estudos clínicos comprovam a eficácia da TCC para ansiedade, depressão, TOC e muito mais.
            </p>
          </div>
          <ModeloCognitivo />
        </div>
        <div className="partes">
          {partes.map((p) => (
            <div key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
