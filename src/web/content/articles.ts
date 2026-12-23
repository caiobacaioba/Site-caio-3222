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
 * A página do artigo e o endereço no sitemap.xml são criados sozinhos na publicação.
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
    slug: "como-escolher-psicologo-em-contagem",
    title: "Como escolher um psicólogo em Contagem: 7 pontos para observar",
    description:
      "Vai começar terapia em Contagem ou BH? Veja como conferir o registro no CRP, a abordagem, o formato do atendimento e o que perguntar no primeiro contato.",
    date: "2026-12-16",
    readingMinutes: 6,
    tags: ["Psicoterapia", "Contagem"],
    content: `
Decidir começar terapia já é um passo importante. Logo depois vem a dúvida: **como escolher o psicólogo certo?** Em Contagem e na região metropolitana de BH há muitos profissionais, e nem sempre é fácil saber por onde começar.

Neste artigo, listo sete pontos práticos para ajudar na escolha, seja qual for o profissional que você procurar.

## 1. Confira o registro no Conselho (CRP)

Todo psicólogo precisa ter registro ativo no Conselho Regional de Psicologia. Em Minas Gerais, o número começa com **CRP 04**. Você pode confirmar o registro no site do Conselho Federal de Psicologia, no Cadastro Nacional de Psicólogos (cadastro.cfp.org.br).

Desconfie de quem não informa o CRP ou se apresenta como "terapeuta" sem formação em Psicologia, principalmente se a pessoa promete resultados rápidos.

## 2. Entenda a abordagem

Existem várias abordagens em psicologia. Algumas têm mais pesquisas científicas para certas demandas. A **Terapia Cognitivo-Comportamental (TCC)**, por exemplo, é uma das mais estudadas para ansiedade e depressão. Pergunte ao profissional como ele trabalha e o que costuma acontecer nas sessões.

Saiba mais em [O que é Terapia Cognitivo-Comportamental](/artigos/o-que-e-terapia-cognitivo-comportamental).

## 3. Veja se ele atende a sua demanda e a sua faixa etária

Alguns psicólogos atendem crianças; outros, adolescentes e adultos; outros, casais. Também vale saber se o profissional tem experiência com o que você está vivendo, como ansiedade, pânico, luto ou dificuldades no trabalho.

## 4. Presencial, online ou os dois

Se você prefere ir ao consultório, a **localização** faz diferença: um lugar fácil de chegar ajuda a manter a frequência das sessões. Para quem mora ou trabalha perto do Eldorado, da Av. João César de Oliveira ou do centro de Contagem, um consultório na região economiza tempo.

Se a rotina é corrida, a terapia online pode ser uma boa opção. O atendimento online segue as mesmas normas éticas do Conselho Federal de Psicologia que o presencial, inclusive o sigilo. Compare os formatos em [Terapia online ou presencial: qual escolher?](/artigos/terapia-online-ou-presencial)

## 5. Pergunte sobre valores, frequência e faltas

É normal perguntar antes de começar:

- qual o valor da sessão e as formas de pagamento;
- se o atendimento é particular ou por plano de saúde (e se emite recibo para reembolso);
- qual a frequência sugerida, geralmente semanal no início;
- como funcionam remarcações e faltas.

Clareza nesses pontos evita desconfortos depois.

## 6. Observe como você se sente na primeira sessão

A relação entre paciente e psicólogo é um dos fatores mais ligados a bons resultados em terapia. Na primeira conversa, observe se você se sentiu ouvido, respeitado e à vontade para fazer perguntas. Não precisa ser "perfeito" logo de cara, mas você deve sentir que pode confiar.

## 7. Desconfie de promessas

Psicólogos não podem prometer cura nem resultados garantidos, segundo o Código de Ética Profissional. Um bom profissional explica como trabalha, define objetivos com você e acompanha a evolução ao longo do processo.

> Se depois de algumas sessões você sentir que não houve conexão, tudo bem conversar sobre isso ou procurar outro profissional. Isso faz parte do cuidado com você.

## Atendimento no Eldorado, em Contagem

Atendo adolescentes e adultos com Terapia Cognitivo-Comportamental no [consultório do Eldorado](/psicologo-eldorado-contagem), em Contagem – MG, e também [online](/terapia-cognitivo-comportamental-online). Se quiser tirar dúvidas antes de agendar, é só chamar no WhatsApp.
`,
  },
  {
    slug: "crise-de-panico-o-que-fazer",
    title: "Crise de pânico: o que fazer na hora e quando buscar ajuda",
    description:
      "Entenda o que é uma crise de pânico, o que fazer durante a crise, quando procurar atendimento médico e como a TCC ajuda no tratamento.",
    date: "2026-12-16",
    readingMinutes: 6,
    tags: ["Ansiedade", "Pânico"],
    content: `
O coração dispara, falta ar, o peito aperta, vem tontura e uma sensação forte de que algo terrível vai acontecer. Quem já teve uma **crise de pânico** sabe como ela assusta. Muitas pessoas vão parar no pronto-socorro achando que estão tendo um infarto.

Neste artigo, explico o que acontece numa crise, o que pode ajudar na hora e quando buscar acompanhamento.

## O que é uma crise de pânico

É um pico de medo intenso que chega rápido, geralmente em poucos minutos, e vem acompanhado de sintomas físicos como:

- coração acelerado ou batendo forte;
- falta de ar ou sensação de sufocamento;
- aperto ou dor no peito;
- tontura, tremores, suor e formigamento;
- sensação de irrealidade ou de "estar fora do corpo";
- medo de morrer, de enlouquecer ou de perder o controle.

A crise é muito desconfortável, mas **costuma passar sozinha em alguns minutos**. O corpo está reagindo como se houvesse um perigo, mesmo quando não há.

> Atenção: dor no peito e falta de ar também podem ter causas médicas. Se for a primeira vez, se os sintomas forem diferentes do habitual ou se houver dúvida, procure atendimento médico (UPA ou pronto-socorro) ou ligue para o SAMU, no 192.

## O que fazer durante a crise

Algumas atitudes podem ajudar a atravessar a crise:

- **Lembre-se do que está acontecendo:** "isso é uma crise de ansiedade, é desconfortável, mas vai passar".
- **Respire devagar:** solte o ar lentamente, por mais tempo do que você inspira. Não é preciso respirar fundo demais.
- **Volte a atenção para o ambiente:** observe cinco coisas que você vê, quatro que você pode tocar, três sons ao seu redor.
- **Não lute contra as sensações:** tentar "expulsar" os sintomas costuma aumentá-los. Deixe que eles venham e passem.
- **Evite fugir automaticamente do lugar,** se você estiver em segurança. Fugir alivia na hora, mas pode reforçar o medo daquele lugar.

## Quando a crise vira um problema maior

Ter uma crise isolada não significa ter transtorno de pânico. O alerta acende quando:

- as crises se repetem;
- você passa a viver com **medo de ter uma nova crise**;
- começa a evitar lugares, como ônibus, metrô, shopping, trânsito ou ficar sozinho;
- a rotina, o trabalho e a vida social ficam limitados.

Nesses casos, vale procurar um psicólogo e, quando indicado, uma avaliação psiquiátrica.

## Como a TCC ajuda no pânico

A **Terapia Cognitivo-Comportamental** é uma das abordagens mais estudadas para o transtorno de pânico. No tratamento, trabalhamos para:

- entender o ciclo do pânico: sensação no corpo → interpretação catastrófica → mais medo → mais sintomas;
- aprender a reinterpretar as sensações físicas;
- enfrentar aos poucos, e de forma planejada, as sensações e os lugares que passaram a ser evitados;
- prevenir recaídas.

Cada plano é construído com a pessoa, no ritmo dela. Leia também [Ansiedade: quando é hora de procurar um psicólogo?](/artigos/ansiedade-quando-procurar-psicologo)

## Atendimento em Contagem e online

Atendo pessoas com crises de pânico e outros quadros de ansiedade no Eldorado, em Contagem – MG, e online. Conheça a página de [terapia para ansiedade em Contagem](/terapia-para-ansiedade-contagem) ou chame no WhatsApp para tirar dúvidas.
`,
  },
  {
    slug: "depressao-sinais-e-tratamento",
    title: "Depressão: sinais, mitos e como a terapia pode ajudar",
    description:
      "Tristeza que não passa, desânimo e falta de prazer? Conheça os sinais da depressão, os mitos mais comuns e como a TCC ajuda no tratamento.",
    date: "2026-12-16",
    readingMinutes: 6,
    tags: ["Depressão", "Saúde mental"],
    content: `
Todo mundo tem dias tristes. A depressão é diferente: ela **dura semanas, pesa no corpo e na mente e tira a vontade de fazer até o que antes dava prazer**. Por ser tão comum, ainda é cercada de mitos que atrasam a busca por ajuda.

## Sinais mais comuns

Os sinais variam de pessoa para pessoa, mas alguns são frequentes:

- tristeza ou sensação de vazio na maior parte do dia;
- perda de interesse ou prazer em atividades de que gostava;
- cansaço e falta de energia, mesmo sem esforço;
- alterações no sono (insônia ou sono em excesso) e no apetite;
- dificuldade de concentração e de tomar decisões;
- sentimento de culpa ou de não ter valor;
- isolamento de amigos e familiares;
- irritabilidade, especialmente em adolescentes.

Quando vários desses sinais aparecem juntos por **duas semanas ou mais** e atrapalham a rotina, é hora de procurar avaliação profissional.

## Mitos sobre a depressão

### "É falta de força de vontade"

Não é. A depressão envolve fatores biológicos, psicológicos e sociais. Dizer para alguém "reagir" costuma aumentar a culpa, e não ajuda.

### "Depressão é só tristeza"

A tristeza é um dos sinais, mas não o único. Muitas pessoas relatam mais cansaço, irritação e falta de vontade do que tristeza propriamente.

### "Se eu tenho motivos para estar feliz, não posso estar deprimido"

A depressão pode acontecer com qualquer pessoa, mesmo quando "está tudo bem" por fora.

### "Terapia é só desabafar"

Desabafar ajuda, mas a psicoterapia vai além: tem objetivos, estratégias e acompanhamento da evolução.

## Como a TCC ajuda na depressão

A **Terapia Cognitivo-Comportamental** é uma das abordagens com mais evidências para depressão. Alguns caminhos trabalhados:

- **Ativação comportamental:** retomar aos poucos atividades que trazem sentido e prazer, quebrando o ciclo de inatividade e desânimo;
- **Reestruturação cognitiva:** identificar pensamentos muito negativos sobre si, o mundo e o futuro, e avaliá-los de forma mais realista;
- **Resolução de problemas:** lidar de forma prática com as situações que pesam no dia a dia;
- **Prevenção de recaídas:** reconhecer sinais de alerta e saber o que fazer.

Em alguns casos, a combinação de psicoterapia com medicação, indicada por um psiquiatra, é o caminho mais adequado. Posso orientar essa busca quando fizer sentido.

> Se você estiver pensando em se machucar ou em tirar a própria vida, procure ajuda agora: CVV, ligação gratuita no 188 (24 horas) ou cvv.org.br. Em emergências, ligue para o SAMU, no 192, ou vá a uma UPA.

## Atendimento em Contagem e online

Atendo adolescentes e adultos no [consultório do Eldorado, em Contagem – MG](/psicologo-eldorado-contagem), e também por [terapia online](/terapia-cognitivo-comportamental-online). Se você se reconheceu neste texto, pode me chamar no WhatsApp para conversarmos.
`,
  },
  {
    slug: "burnout-sinais-de-esgotamento",
    title: "Burnout: sinais de esgotamento no trabalho e o que fazer",
    description:
      "Cansaço que não passa, distanciamento do trabalho e sensação de ineficácia. Veja os sinais de burnout e como a psicoterapia ajuda na recuperação.",
    date: "2026-12-16",
    readingMinutes: 5,
    tags: ["Burnout", "Trabalho"],
    content: `
Acordar já cansado, sentir aperto só de pensar no trabalho, não conseguir desligar no fim de semana. Para muita gente em Contagem e na região metropolitana de BH, a rotina inclui longas jornadas, trânsito e pouco tempo para descanso. Quando esse desgaste vira algo constante, pode ser **burnout**.

## O que é burnout

O burnout, ou síndrome do esgotamento profissional, é reconhecido pela Organização Mundial da Saúde como um fenômeno ligado ao **estresse crônico no trabalho que não foi bem administrado**. Ele costuma ter três características:

- **exaustão:** cansaço físico e emocional que não melhora com descanso;
- **distanciamento:** cinismo, irritação ou indiferença em relação ao trabalho;
- **sensação de ineficácia:** sentir que nada do que faz é suficiente.

## Sinais de alerta

- dificuldade para dormir ou sono que não descansa;
- dores de cabeça, tensão muscular e problemas digestivos frequentes;
- irritabilidade com colegas, clientes ou família;
- esquecimentos e dificuldade de concentração;
- vontade de faltar ou medo do domingo à noite;
- uso maior de álcool, comida ou telas para "aliviar";
- sensação de que não há saída.

Os sinais podem se parecer com os de ansiedade e depressão, e às vezes aparecem juntos. Por isso, uma avaliação profissional ajuda a entender o que está acontecendo.

## O que fazer

- **Leve os sinais a sério:** o esgotamento tende a piorar quando é ignorado.
- **Converse com um profissional de saúde:** psicólogo e, quando necessário, médico ou psiquiatra, que podem avaliar inclusive a necessidade de afastamento.
- **Reveja limites possíveis:** pausas, horários, demandas e o que está ao seu alcance mudar.
- **Recupere o básico:** sono, alimentação, movimento e tempo com pessoas importantes.

## Como a psicoterapia ajuda

Na **Terapia Cognitivo-Comportamental**, trabalhamos para:

- identificar o que está sobrecarregando você e o que mantém o ciclo de esgotamento;
- lidar com o perfeccionismo, a autocobrança e a dificuldade de dizer "não";
- desenvolver estratégias de manejo do estresse e de organização;
- planejar, com cuidado, a volta à rotina ou mudanças de carreira, quando for o caso.

> O objetivo não é apenas "aguentar mais", e sim construir uma relação mais sustentável com o trabalho.

## Atendimento em Contagem e online

Atendo adultos com esgotamento e estresse no trabalho no Eldorado, em Contagem – MG, e também [online](/terapia-cognitivo-comportamental-online), opção prática para quem tem a agenda cheia. Chame no WhatsApp para tirar dúvidas ou agendar.
`,
  },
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
