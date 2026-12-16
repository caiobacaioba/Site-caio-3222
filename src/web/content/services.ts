/**
 * PÁGINAS DE SERVIÇO (ATENDIMENTOS)
 *
 * Cada bloco { ... } vira uma página em psicaioaugusto.com.br/<slug>.
 * Elas existem para aparecer em buscas específicas do Google
 * (ex.: "terapia para ansiedade em Contagem").
 *
 * O texto (content) usa a mesma marcação dos artigos:
 *   ## Título de seção   ### Subtítulo   - item de lista   > destaque
 *   **negrito**  *itálico*  [texto do link](/endereco)
 *
 * Ao criar uma página nova, adicione o endereço em public/sitemap.xml
 * e a rota em src/web/app.tsx.
 */

export type Service = {
  slug: string;          // endereço: psicaioaugusto.com.br/<slug>
  menuLabel: string;     // nome curto usado no rodapé e nos links entre páginas
  seoTitle: string;      // título que aparece no Google (até ~60 caracteres)
  description: string;   // resumo que aparece no Google (até ~155 caracteres)
  eyebrow: string;       // etiqueta acima do título
  h1: string;            // título principal da página
  h1Accent: string;      // parte do título em itálico azul-claro
  lead: string;          // parágrafo de abertura
  facts: { label: string; value: string }[];
  content: string;
  faqs: { q: string; a: string }[];
  relatedArticles: string[]; // slugs de artigos
  serviceType: string;   // para o Google entender o serviço
  areaServed: string[];
};

const DEFAULT_FACTS_PRESENCIAL = { label: "Presencial", value: "Eldorado, Contagem – MG" };
const DEFAULT_FACTS_ONLINE = { label: "Online", value: "Por videochamada" };
const DEFAULT_FACTS_SESSAO = { label: "Sessões", value: "50 a 60 minutos" };

export const services: Service[] = [
  {
    slug: "terapia-para-ansiedade-contagem",
    menuLabel: "Terapia para ansiedade",
    seoTitle: "Terapia para Ansiedade em Contagem – MG | TCC | Caio Augusto",
    description:
      "Psicólogo em Contagem (Eldorado) com Terapia Cognitivo-Comportamental para ansiedade, pânico e preocupação excessiva. Presencial e online.",
    eyebrow: "Ansiedade · Contagem – MG",
    h1: "Terapia para ansiedade em",
    h1Accent: "Contagem",
    lead:
      "Preocupação que não desliga, tensão no corpo, crises de pânico ou medo de situações do dia a dia. A ansiedade é uma das queixas mais comuns no consultório e uma das que mais têm tratamentos psicológicos estudados pela ciência.",
    facts: [
      { label: "Abordagem", value: "Terapia Cognitivo-Comportamental" },
      DEFAULT_FACTS_PRESENCIAL,
      DEFAULT_FACTS_ONLINE,
      DEFAULT_FACTS_SESSAO,
    ],
    content: `
## Quando a ansiedade merece atenção

Sentir ansiedade é normal: ela nos prepara para lidar com desafios. Ela passa a merecer cuidado quando fica intensa, frequente e começa a atrapalhar a vida. Alguns sinais comuns:

- Preocupação constante e difícil de controlar, mesmo com coisas pequenas
- Tensão muscular, dor de cabeça, aperto no peito ou problemas de sono
- Crises de medo intenso, com coração acelerado e falta de ar (crises de pânico)
- Evitar lugares, pessoas ou tarefas por medo do que pode acontecer
- Irritabilidade, cansaço e dificuldade de concentração
- Sensação de estar sempre "no limite"

Se você se reconhece em vários desses pontos, vale conversar com um psicólogo. Leia também: [Ansiedade: quando é hora de procurar um psicólogo?](/artigos/ansiedade-quando-procurar-psicologo)

## Como a TCC ajuda no tratamento da ansiedade

A Terapia Cognitivo-Comportamental (TCC) é uma das abordagens com mais pesquisas para os transtornos de ansiedade. Em vez de apenas conversar sobre o problema, trabalhamos juntos com objetivos claros:

- **Entender o seu ciclo de ansiedade:** o que dispara, o que você pensa, sente e faz, e o que mantém o problema
- **Aprender a lidar com os pensamentos ansiosos:** reconhecer interpretações catastróficas e construir formas mais realistas de pensar
- **Enfrentar o medo de forma gradual e planejada:** reduzir a evitação, que alivia no curto prazo mas alimenta a ansiedade
- **Desenvolver habilidades práticas:** respiração, organização de preocupações, resolução de problemas e cuidado com o sono
- **Prevenir recaídas:** saber o que fazer quando a ansiedade voltar a aparecer

> Cada pessoa tem uma história e um ritmo. O plano de tratamento é construído com você e revisado ao longo do processo.

## Para quais quadros

Atendo adolescentes e adultos com:

- Ansiedade generalizada (preocupação excessiva)
- Crises de pânico
- Ansiedade social e medo de avaliação
- Fobias específicas
- Ansiedade ligada ao trabalho, aos estudos e ao esgotamento

Quando é útil, posso orientar a busca por avaliação psiquiátrica e conversar com outros profissionais que acompanham você, sempre com o seu consentimento.

## Atendimento em Contagem e online

O consultório fica na Av. João César de Oliveira, 1632, no Eldorado, em Contagem – MG, com acesso fácil para quem vem de Belo Horizonte, Betim e região. Se preferir, a terapia também pode ser feita online, por videochamada.
`,
    faqs: [
      {
        q: "Quanto tempo dura a terapia para ansiedade?",
        a: "Depende de cada pessoa, da intensidade dos sintomas e dos objetivos. Na TCC, definimos metas desde o início e acompanhamos a evolução junto com você, para que o processo tenha direção e possa ser revisto.",
      },
      {
        q: "Preciso tomar remédio para ansiedade?",
        a: "Nem sempre. A decisão sobre medicação é do médico psiquiatra. A psicoterapia pode ser feita com ou sem medicação, e, quando faz sentido, posso orientar a busca por uma avaliação psiquiátrica.",
      },
      {
        q: "A terapia online funciona para ansiedade?",
        a: "Estudos indicam que a TCC online tem resultados semelhantes aos do atendimento presencial para muitos quadros de ansiedade. Na primeira conversa avaliamos juntos qual formato faz mais sentido para você.",
      },
      {
        q: "Como agendar a primeira sessão?",
        a: "Você pode chamar no WhatsApp (31) 99887-9744 ou escolher um horário na agenda online. A primeira sessão é uma conversa de avaliação, sem compromisso de continuidade.",
      },
    ],
    relatedArticles: ["ansiedade-quando-procurar-psicologo", "o-que-e-terapia-cognitivo-comportamental"],
    serviceType: "Psicoterapia para ansiedade (Terapia Cognitivo-Comportamental)",
    areaServed: ["Contagem", "Belo Horizonte", "Betim"],
  },
  {
    slug: "terapia-cognitivo-comportamental-online",
    menuLabel: "TCC online",
    seoTitle: "TCC Online: Terapia Cognitivo-Comportamental | Caio Augusto",
    description:
      "Terapia Cognitivo-Comportamental online por videochamada, com sigilo e horário marcado. Psicólogo Caio Augusto Ferreira, CRP 04/79361.",
    eyebrow: "Terapia online · Todo o Brasil",
    h1: "Terapia Cognitivo-Comportamental",
    h1Accent: "online",
    lead:
      "A mesma terapia do consultório, feita por videochamada, de onde você estiver. Uma opção para quem tem a rotina corrida, mora longe ou se sente mais à vontade em casa.",
    facts: [
      { label: "Formato", value: "Videochamada" },
      { label: "Abordagem", value: "Terapia Cognitivo-Comportamental" },
      { label: "Atende", value: "Brasileiros em qualquer cidade" },
      DEFAULT_FACTS_SESSAO,
    ],
    content: `
## Como funciona a terapia online

- **Agendamento:** você escolhe um horário pelo WhatsApp ou pela agenda online
- **Antes da sessão:** você recebe o link da videochamada. Basta celular ou computador com internet, câmera e fone de ouvido
- **Durante a sessão:** conversamos como no consultório, com duração de 50 a 60 minutos
- **Entre as sessões:** podem ser combinadas atividades práticas, parte importante da TCC

## O que é a Terapia Cognitivo-Comportamental

A TCC é uma abordagem estruturada e com muitas pesquisas científicas. Ela parte da ideia de que a forma como interpretamos as situações influencia o que sentimos e fazemos. Juntos, identificamos padrões que mantêm o sofrimento e construímos novas formas de pensar e agir, com objetivos definidos em conjunto.

Saiba mais em [O que é Terapia Cognitivo-Comportamental](/artigos/o-que-e-terapia-cognitivo-comportamental).

## A terapia online funciona?

Pesquisas indicam que a TCC realizada por videochamada tem resultados semelhantes aos do atendimento presencial para muitas demandas, como ansiedade e depressão. O mais importante é a relação de confiança e o trabalho feito em conjunto, e isso também acontece online.

> O atendimento online não é indicado em situações de crise grave ou risco. Nesses casos, a orientação é buscar atendimento presencial ou serviços de urgência.

## Sigilo e cuidados

- Sessões em plataforma de videochamada segura, sem gravação
- O mesmo sigilo profissional do atendimento presencial, previsto no Código de Ética do psicólogo
- Recomendo um local reservado, onde você possa falar à vontade, e o uso de fone de ouvido

## Para quem é indicada

Adolescentes (com autorização dos responsáveis) e adultos que buscam ajuda com:

- Ansiedade, crises de pânico e preocupação excessiva
- Tristeza persistente e desânimo
- Estresse, esgotamento e dificuldades no trabalho
- Autoestima e relacionamentos

Compare os formatos em [Terapia online ou presencial: qual escolher?](/artigos/terapia-online-ou-presencial)
`,
    faqs: [
      {
        q: "Qual plataforma é usada nas sessões online?",
        a: "As sessões são feitas por uma plataforma de videochamada segura. O link é enviado antes de cada sessão e você não precisa instalar nada complicado.",
      },
      {
        q: "Moro em outra cidade ou estado. Posso fazer terapia online?",
        a: "Sim. O atendimento online está disponível para pessoas em qualquer cidade do Brasil.",
      },
      {
        q: "Posso alternar entre sessões online e presenciais?",
        a: "Sim. Quem mora em Contagem, Belo Horizonte ou região pode combinar os dois formatos, de acordo com a rotina.",
      },
      {
        q: "E se a internet cair durante a sessão?",
        a: "Tentamos reconectar em seguida. Se não for possível, combinamos como continuar, por telefone ou em outro horário.",
      },
    ],
    relatedArticles: ["terapia-online-ou-presencial", "o-que-e-terapia-cognitivo-comportamental"],
    serviceType: "Psicoterapia online (Terapia Cognitivo-Comportamental)",
    areaServed: ["Brasil"],
  },
  {
    slug: "psicologo-eldorado-contagem",
    menuLabel: "Psicólogo no Eldorado",
    seoTitle: "Psicólogo no Eldorado, Contagem – MG | Adultos e Adolescentes",
    description:
      "Consultório de psicologia no Eldorado, em Contagem – MG. Psicoterapia para adultos e adolescentes com Terapia Cognitivo-Comportamental.",
    eyebrow: "Eldorado · Contagem – MG",
    h1: "Psicólogo para adultos e adolescentes no",
    h1Accent: "Eldorado",
    lead:
      "Atendimento psicológico presencial na Av. João César de Oliveira, no Eldorado, em Contagem. Um espaço reservado e acolhedor para cuidar da sua saúde emocional, com uma abordagem baseada em evidências científicas.",
    facts: [
      { label: "Endereço", value: "Av. João César de Oliveira, 1632" },
      { label: "Público", value: "Adultos e adolescentes" },
      { label: "Abordagem", value: "Terapia Cognitivo-Comportamental" },
      DEFAULT_FACTS_SESSAO,
    ],
    content: `
## Psicoterapia para adultos

A vida adulta traz muitas demandas ao mesmo tempo: trabalho, relacionamentos, família, finanças e decisões importantes. A terapia é um espaço para entender o que está acontecendo com você e construir caminhos possíveis. Algumas demandas que atendo:

- Ansiedade, crises de pânico e preocupação excessiva
- Depressão, desânimo e perda de interesse
- Estresse, esgotamento e dificuldades no trabalho
- Autoestima e autocrítica excessiva
- TOC e pensamentos intrusivos
- TDAH na vida adulta e dificuldade de organização
- Conflitos em relacionamentos

## Psicoterapia para adolescentes

A adolescência é uma fase de muitas mudanças, e nem sempre é fácil falar sobre o que se sente. Na terapia, o adolescente encontra um espaço seguro e sigiloso para lidar com ansiedade, pressão escolar, relações com amigos e família, autoestima e emoções intensas.

Os responsáveis participam do início do processo e recebem orientações quando necessário, sempre respeitando o sigilo do adolescente, dentro do que prevê o Código de Ética do psicólogo.

## Como funciona o atendimento

- **Primeiro contato:** pelo WhatsApp ou pela agenda online, você escolhe um horário
- **Primeira sessão:** uma conversa de avaliação, para entender o que trouxe você até aqui e explicar como trabalho
- **Plano de tratamento:** definimos juntos os objetivos e a frequência das sessões, geralmente semanais no início
- **Acompanhamento:** revisamos a evolução ao longo do processo e ajustamos o que for preciso

## Como chegar

O consultório fica na **Av. João César de Oliveira, 1632, Eldorado, Contagem – MG, CEP 32310-000**. Fica em uma das principais avenidas de Contagem, com acesso prático para quem vem de outros bairros da cidade, de Belo Horizonte e de Betim.

Prefere não se deslocar? Também ofereço [Terapia Cognitivo-Comportamental online](/terapia-cognitivo-comportamental-online).
`,
    faqs: [
      {
        q: "Atende por plano de saúde?",
        a: "Atualmente o atendimento é particular. Para informações sobre valores e formas de pagamento, chame no WhatsApp (31) 99887-9744.",
      },
      {
        q: "A partir de qual idade você atende?",
        a: "Atendo adolescentes e adultos. Para adolescentes, os responsáveis participam do primeiro contato e autorizam o início do acompanhamento.",
      },
      {
        q: "Preciso de encaminhamento médico?",
        a: "Não. Você pode agendar diretamente. Se for útil, posso orientar a busca por outros profissionais, como psiquiatras.",
      },
      {
        q: "O consultório atende com hora marcada?",
        a: "Sim, todos os atendimentos são com hora marcada, para garantir pontualidade e privacidade.",
      },
    ],
    relatedArticles: ["o-que-e-terapia-cognitivo-comportamental", "terapia-online-ou-presencial"],
    serviceType: "Psicoterapia para adultos e adolescentes",
    areaServed: ["Eldorado", "Contagem", "Belo Horizonte", "Betim"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
