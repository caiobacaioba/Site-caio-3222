/**
 * ARTIGOS DO SITE
 *
 * Para publicar um artigo novo, copie um bloco { ... } abaixo, cole no TOPO da lista
 * e troque os campos. O texto (content) usa uma marcação simples:
 *   ## Título de seção        ### Subtítulo
 *   - item de lista           > destaque
 *   **negrito**  *itálico*    [texto do link](https://...)
 * Deixe uma linha em branco entre parágrafos.
 *
 * Depois de publicar, adicione o endereço do artigo em public/sitemap.xml.
 */

export type Article = {
  slug: string;          // endereço: psicaioaugusto.com.br/artigos/<slug> (minúsculas, sem acento, com hífens)
  title: string;         // título que aparece no Google (ideal: até ~60 caracteres)
  description: string;   // resumo que aparece no Google (ideal: até ~155 caracteres)
  date: string;          // data de publicação, AAAA-MM-DD
  readingMinutes: number;
  tags: string[];
  content: string;
};

export const articles: Article[] = [
  {
    slug: "ansiedade-quando-procurar-psicologo",
    title: "Ansiedade: quando é hora de procurar um psicólogo?",
    description:
      "Entenda a diferença entre a ansiedade do dia a dia e a que merece atenção, os sinais mais comuns e como a psicoterapia pode ajudar.",
    date: "2026-12-10",
    readingMinutes: 5,
    tags: ["Ansiedade", "Saúde mental"],
    content: `
Sentir ansiedade faz parte da vida. Ela aparece antes de uma prova, de uma entrevista de emprego ou de uma conversa difícil, e costuma passar quando a situação termina. Em doses moderadas, ela até ajuda: deixa a gente mais atento e preparado.

O problema começa quando a ansiedade **deixa de ser pontual e passa a ocupar espaço demais** na rotina. Neste artigo, explico como diferenciar uma coisa da outra e quando vale a pena buscar ajuda profissional.

## Ansiedade comum x ansiedade que merece atenção

A ansiedade do dia a dia tem um motivo claro, é proporcional à situação e diminui quando ela passa. Já a ansiedade que merece atenção costuma:

- aparecer sem um motivo claro ou de forma desproporcional ao que está acontecendo;
- durar semanas ou meses, e não apenas alguns dias;
- atrapalhar o sono, o trabalho, os estudos ou os relacionamentos;
- fazer você evitar lugares, pessoas ou situações para não sentir desconforto.

## Sinais mais comuns

A ansiedade se manifesta no corpo, nos pensamentos e no comportamento. Alguns sinais frequentes:

- **No corpo:** tensão muscular, coração acelerado, falta de ar, aperto no peito, dor de estômago, cansaço constante.
- **Nos pensamentos:** preocupação excessiva, sensação de que algo ruim vai acontecer, dificuldade de "desligar" a mente.
- **No comportamento:** adiar tarefas, evitar situações, irritabilidade, dificuldade de concentração.

> Ter um ou outro desses sinais de vez em quando é normal. O alerta acende quando eles são frequentes, intensos e começam a limitar a sua vida.

## Quando procurar um psicólogo

Vale buscar ajuda quando a ansiedade está te impedindo de fazer coisas que são importantes para você, quando você sente que perdeu o controle das preocupações ou quando o sofrimento já dura bastante tempo. Não é preciso esperar "ficar muito ruim" para começar: quanto antes, mais fácil costuma ser o caminho.

Se os sintomas físicos forem intensos, também é importante passar por uma avaliação médica para descartar outras causas.

## Como a psicoterapia pode ajudar

A **Terapia Cognitivo-Comportamental (TCC)** é uma das abordagens mais estudadas para ansiedade. Na prática, trabalhamos juntos para:

- entender o que dispara e o que mantém a ansiedade;
- identificar pensamentos automáticos e aprender a questioná-los;
- desenvolver estratégias para lidar com o desconforto, em vez de apenas evitá-lo;
- retomar, aos poucos, as atividades que a ansiedade vinha limitando.

Cada pessoa tem o seu ritmo, e o plano é construído em conjunto. Se quiser entender melhor como funciona, leia também [O que é a Terapia Cognitivo-Comportamental](/artigos/o-que-e-terapia-cognitivo-comportamental).

## Atendimento em Contagem e online

Atendo adolescentes e adultos presencialmente no bairro Eldorado, em Contagem – MG, e também online. Se você se identificou com este texto, pode me chamar no WhatsApp para tirar dúvidas ou agendar uma primeira conversa.
`,
  },
  {
    slug: "o-que-e-terapia-cognitivo-comportamental",
    title: "O que é a Terapia Cognitivo-Comportamental (TCC)?",
    description:
      "Como funciona a TCC, o que acontece nas sessões, para quais demandas ela é indicada e o que esperar do processo terapêutico.",
    date: "2026-12-10",
    readingMinutes: 6,
    tags: ["TCC", "Psicoterapia"],
    content: `
A Terapia Cognitivo-Comportamental, ou **TCC**, é uma das abordagens de psicoterapia mais pesquisadas no mundo. Ela parte de uma ideia simples: a forma como interpretamos as situações influencia o que sentimos e como agimos.

## A ideia central: pensamentos, emoções e comportamentos

Imagine que um amigo não responde sua mensagem. Se você pensa "ele deve estar ocupado", provavelmente segue o dia tranquilo. Se pensa "fiz algo errado, ele está chateado comigo", pode sentir ansiedade ou tristeza, e talvez até evitar falar com ele.

A situação é a mesma; o que muda é a interpretação. Na TCC, aprendemos a **perceber esses pensamentos automáticos**, avaliar se eles fazem sentido e construir formas mais equilibradas e úteis de olhar para o que acontece.

## Como são as sessões

A TCC é uma terapia **estruturada e colaborativa**. Em geral, as sessões têm:

- uma conversa sobre como foi a semana e o que é mais importante trabalhar naquele dia;
- o uso de técnicas para compreender e lidar com o problema escolhido;
- a combinação de pequenas tarefas para praticar entre uma sessão e outra.

Essas tarefas não são "dever de casa" no sentido escolar: são formas de levar o que é trabalhado no consultório para a vida real, que é onde a mudança acontece.

## Para quais demandas a TCC é indicada

Há muitas pesquisas sobre o uso da TCC em diversas situações, como:

- ansiedade, crises de pânico e fobias;
- depressão;
- TOC (transtorno obsessivo-compulsivo);
- fobia social e timidez intensa;
- estresse, autoestima e dificuldades nos relacionamentos;
- apoio a pessoas com TDAH na organização da rotina.

Cada caso é avaliado individualmente. Em algumas situações, o acompanhamento com psiquiatra pode ser indicado junto com a terapia.

## Quanto tempo dura?

Não existe um número fixo de sessões. A TCC costuma trabalhar com objetivos definidos em conjunto, e o andamento é revisado ao longo do processo. A duração depende da demanda, do momento de vida e do ritmo de cada pessoa.

> O objetivo, no longo prazo, é que você desenvolva autonomia, ou seja, que consiga usar por conta própria as ferramentas aprendidas na terapia.

## Como começar

A primeira sessão é um espaço para nos conhecermos: você conta o que te trouxe até ali e eu explico como trabalho. Atendo presencialmente no Eldorado, em Contagem – MG, e online. Se quiser saber mais, leia também [Terapia online ou presencial: como escolher](/artigos/terapia-online-ou-presencial).
`,
  },
  {
    slug: "terapia-online-ou-presencial",
    title: "Terapia online ou presencial: como escolher?",
    description:
      "Vantagens de cada formato, cuidados com a terapia online e dicas para decidir o que funciona melhor para a sua rotina.",
    date: "2026-12-10",
    readingMinutes: 4,
    tags: ["Terapia online", "Psicoterapia"],
    content: `
Uma dúvida comum de quem está pensando em começar a terapia é: **online ou presencial?** As duas modalidades são reconhecidas pelo Conselho Federal de Psicologia e seguem as mesmas regras de ética e sigilo. A melhor escolha depende da sua rotina e das suas preferências.

## Vantagens da terapia presencial

- Um espaço fora de casa, reservado só para você, sem interrupções.
- Para algumas pessoas, o deslocamento ajuda a "entrar" e "sair" do clima da sessão.
- Pode ser mais confortável para quem não tem um lugar reservado em casa para falar com privacidade.

## Vantagens da terapia online

- Economia de tempo com deslocamento e mais flexibilidade de horário.
- Possibilidade de manter o acompanhamento mesmo em viagens ou mudanças de cidade.
- Pesquisas indicam que, para muitas demandas, a terapia online tem resultados comparáveis aos do formato presencial.

## Cuidados para a sessão online

Para aproveitar bem a terapia online, vale:

- escolher um lugar reservado, onde ninguém vá escutar a conversa;
- usar fones de ouvido;
- verificar a conexão de internet antes da sessão;
- desligar notificações e evitar fazer outras coisas ao mesmo tempo.

> Também é possível combinar os dois formatos, por exemplo, sessões presenciais na maior parte do tempo e online em semanas mais corridas.

## Como decidir

Pergunte-se: qual formato é mais fácil de manter com regularidade? A constância é uma parte importante do processo terapêutico, então o melhor formato costuma ser aquele que cabe na sua rotina.

## Atendimento em Contagem e online

Meu consultório fica na Av. João César de Oliveira, 1632, no bairro Eldorado, em Contagem – MG, perto de quem mora em Contagem, Belo Horizonte e Betim. Para quem está mais longe, o atendimento online funciona para todo o Brasil. Se tiver dúvidas sobre qual formato escolher, é só me chamar no WhatsApp.
`,
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
}
