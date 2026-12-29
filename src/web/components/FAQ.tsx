import { Pergunta } from "./Pergunta";

const faqs = [
  {
    q: "Como funciona a primeira sessão?",
    a: "A primeira sessão é uma consulta de avaliação. Conversamos sobre o que te trouxe até a terapia, suas expectativas e objetivos. Também explico como funciona meu trabalho e respondemos dúvidas. Não há compromisso: é um espaço para você decidir se quer continuar.",
  },
  {
    q: "Com que frequência acontecem as sessões?",
    a: "Na maioria dos casos, iniciamos com sessões semanais, que geralmente duram entre 50 e 60 minutos. À medida que o processo avança, podemos ajustar a frequência conforme suas necessidades e evolução.",
  },
  {
    q: "O atendimento online tem a mesma eficácia?",
    a: "Para muitas demandas, sim. Pesquisas indicam resultados semelhantes aos do atendimento presencial. A plataforma é segura, sigilosa e com qualidade de vídeo e áudio adequados para o atendimento.",
  },
  {
    q: "Quanto tempo dura um processo terapêutico?",
    a: "A TCC é uma abordagem focada e estruturada, o que geralmente resulta em tratamentos mais breves em comparação a outras abordagens. O tempo varia de pessoa para pessoa e conforme a demanda, e é avaliado em conjunto ao longo do processo.",
  },
  {
    q: "Onde fica o consultório?",
    a: "O consultório fica na Av. João César de Oliveira, 1632, no bairro Eldorado, em Contagem – MG. Atendo com hora marcada. Para quem mora em Belo Horizonte, Betim ou outras cidades, também ofereço atendimento online por videochamada.",
  },
  {
    q: "A partir de qual idade você atende?",
    a: "Atendo adultos e adolescentes a partir de 12 anos. No caso dos adolescentes, os responsáveis participam do primeiro contato e autorizam o início do acompanhamento.",
  },
  {
    q: "Você atende planos de saúde? Dá recibo?",
    a: "O atendimento é particular e eu dou recibo, que pode ser usado no Imposto de Renda e em pedidos de reembolso, conforme as regras do seu plano. Para informações sobre valores e formas de pagamento, entre em contato por WhatsApp ou pelo formulário de contato.",
  },
  {
    q: "Como funciona para remarcar uma sessão?",
    a: "É só avisar pelo WhatsApp com antecedência. Os prazos estão no contrato que entrego com as informações do atendimento. Se algum ponto não ficar claro, me pergunte.",
  },
  {
    q: "O que é discutido em sessão fica em sigilo?",
    a: "Absolutamente. O sigilo profissional é uma obrigação ética e legal do psicólogo. Tudo o que é compartilhado em sessão é estritamente confidencial, com exceção das situações previstas no Código de Ética do Conselho Federal de Psicologia.",
  },
  {
    q: "Qual a diferença entre psicólogo e psiquiatra?",
    a: "O psicólogo realiza psicoterapia: trabalha com a mente através da fala, técnicas e comportamento. O psiquiatra é médico e pode prescrever medicamentos. Em muitos casos, o tratamento combinado (terapia + medicação) é o mais eficaz, e trabalhamos em colaboração quando necessário.",
  },
];

export function FAQ() {
  return (
    <section id="duvidas" className="sec">
      <div className="faixa duas">
        <h2>Dúvidas comuns sobre o processo</h2>
        <div>
          {faqs.map((f) => <Pergunta key={f.q} q={f.q} a={f.a} />)}
        </div>
      </div>
    </section>
  );
}
