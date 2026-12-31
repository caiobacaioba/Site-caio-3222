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
 * A página nova, a rota e o endereço no sitemap.xml são criados sozinhos na publicação.
 */

export type Service = {
  slug: string;          // endereço: psicaioaugusto.com.br/<slug>
  nome?: string;         // opcional: nome do serviço para o Google, quando o título da página é uma frase
  menuLabel: string;     // nome curto usado no rodapé e nos links entre páginas
  seoTitle: string;      // título que aparece no Google (até ~60 caracteres)
  description: string;   // resumo que aparece no Google (até ~155 caracteres)
  h1: string;            // título principal da página
  h1Accent: string;      // fim do título (ex.: a cidade)
  lead: string;          // parágrafo de abertura
  foto?: boolean;        // opcional: true mostra a foto do Caio no início da página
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
- Tensão muscular, dor de cabeça, aperto no peito ou [problemas de sono](/terapia-para-insonia-contagem)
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
- [Ansiedade social](/terapia-para-fobia-social-contagem) e medo de avaliação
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
    relatedArticles: ["ansiedade-quando-procurar-psicologo", "crise-de-panico-o-que-fazer", "como-parar-de-pensar-demais"],
    serviceType: "Psicoterapia para ansiedade (Terapia Cognitivo-Comportamental)",
    areaServed: ["Contagem", "Belo Horizonte", "Betim"],
  },
  {
    slug: "terapia-para-depressao-contagem",
    nome: "Tratamento da depressão em Contagem",
    menuLabel: "Terapia para depressão",
    seoTitle: "Tratamento da Depressão em Contagem – MG | TCC | Caio Augusto",
    description:
      "Como funciona o tratamento da depressão com TCC: etapas, duração, remédio e prevenção de recaída. Psicólogo no Eldorado, em Contagem, e online.",
    h1: "Como funciona o tratamento da",
    h1Accent: "depressão",
    lead:
      "A depressão tira energia justamente do que ajudaria a melhorar: sair, conversar, começar. O tratamento leva isso em conta e avança em passos pequenos, combinados com você.",
    facts: [
      { label: "Abordagem", value: "Terapia Cognitivo-Comportamental" },
      DEFAULT_FACTS_PRESENCIAL,
      DEFAULT_FACTS_ONLINE,
      DEFAULT_FACTS_SESSAO,
    ],
    content: `
## Quando é mais do que tristeza

Tristeza faz parte da vida e costuma passar. Na depressão, os sintomas ficam por duas semanas ou mais, na maior parte do dia, e atrapalham o trabalho, os estudos e as relações. Os mais comuns são:

- tristeza, vazio ou irritação quase todos os dias
- perda de interesse pelo que antes dava prazer
- cansaço, mesmo sem ter feito esforço
- sono ou apetite bem diferentes do habitual
- dificuldade para se concentrar e decidir
- culpa e sensação de não ter valor

O artigo [Depressão: sinais, mitos e como a terapia pode ajudar](/artigos/depressao-sinais-e-tratamento) explica melhor cada ponto.

## O tratamento, etapa por etapa

### 1. Avaliação

As primeiras sessões servem para entender quando isso começou, como está a sua rotina, o que você já tentou e o que gostaria de recuperar. Problemas de tireoide, anemia e alguns remédios podem causar sintomas parecidos, por isso às vezes sugiro também uma consulta médica.

### 2. Mapa do que mantém a depressão

Desenhamos o ciclo juntos. Um exemplo: sem energia, a pessoa cancela planos. Com menos planos, tem menos momentos bons e mais tempo para pensar mal de si. A energia cai de novo, e o convite seguinte também é recusado.

### 3. Retomada das atividades

Costuma ser a primeira parte prática. Escolhemos ações pequenas, com dia e hora, ligadas ao que importa para você: tomar sol dez minutos, responder uma mensagem, voltar a uma aula. A ordem é esta mesma: primeiro a ação, depois a vontade. O nome técnico é ativação comportamental, e em um estudo inglês com 440 adultos ela teve resultado equivalente ao da TCC completa ([Richards e colegas, 2016](https://doi.org/10.1016/S0140-6736%2816%2931140-0)).

### 4. Trabalho com os pensamentos

"Eu estrago tudo" e "nada vai mudar" parecem fatos quando se está deprimido. Na sessão, aprendemos a tratá-los como hipóteses e a conferir as provas. A lista de [distorções cognitivas](/artigos/distorcoes-cognitivas) mostra os padrões mais frequentes.

### 5. Prevenção de recaída

Antes de encerrar, montamos um plano por escrito: quais são os seus primeiros sinais de alerta, o que ajudou, a quem recorrer. As sessões vão ficando mais espaçadas. Em 16 estudos com pessoas que tinham melhorado só em parte, intervenções psicológicas diminuíram o risco de recaída ao longo de um ano ([Gülpen e colegas, 2025](https://doi.org/10.1017/S0033291725000157)).

## O que dizem as pesquisas

A TCC é a psicoterapia mais estudada para depressão. Uma análise de 409 estudos, com 52.702 pacientes, encontrou efeito de moderado a grande, parecido com o dos medicamentos no curto prazo ([Cuijpers e colegas, 2023](https://doi.org/10.1002/wps.21069)).

Isso não significa que todo mundo melhora no mesmo ritmo. Em outra análise, cerca de um terço das pessoas estava praticamente sem sintomas ao fim da psicoterapia ([Cuijpers e colegas, 2021](https://doi.org/10.1111/acps.13335)). Por isso acompanhamos a evolução e mudamos o plano quando ele não está ajudando.

## Terapia, remédio ou os dois?

Depende da intensidade dos sintomas, da sua história e da sua preferência. Na mesma análise de 2023, terapia e remédio juntos funcionaram melhor do que só o remédio, sem diferença clara em relação à TCC sozinha. Em quadros moderados e graves, oriento uma avaliação com psiquiatra, que é quem decide sobre a medicação. Se você já toma, não interrompa por conta própria.
`,
    faqs: [
      {
        q: "Quanto tempo dura o tratamento da depressão?",
        a: "Varia de pessoa para pessoa. Como referência, a diretriz britânica (NICE) descreve a TCC individual para depressão com cerca de 16 sessões, e mais quando há outros problemas junto. Combinamos objetivos no início e revisamos a evolução ao longo do caminho.",
      },
      {
        q: "Não tenho energia nem para marcar. O que eu faço?",
        a: "Uma mensagem curta no WhatsApp já basta, algo como \"quero marcar\". Se sair de casa estiver difícil, a primeira sessão pode ser online.",
      },
      {
        q: "Vou precisar falar do passado?",
        a: "Falamos do passado quando ele ajuda a entender o que acontece hoje. A maior parte do trabalho fica no presente: rotina, pensamentos e relações de agora. Você decide o que contar e quando.",
      },
      {
        q: "Alguém da família pode participar?",
        a: "Pode, se você quiser e autorizar. Uma conversa com a família costuma ajudar a explicar o que é depressão e que tipo de apoio funciona. O que você conta nas sessões continua em sigilo.",
      },
    ],
    relatedArticles: ["depressao-sinais-e-tratamento", "distorcoes-cognitivas", "insonia-o-que-fazer"],
    serviceType: "Psicoterapia para depressão (Terapia Cognitivo-Comportamental)",
    areaServed: ["Contagem", "Belo Horizonte", "Betim"],
  },
  {
    slug: "terapia-para-toc-contagem",
    nome: "Tratamento do TOC em Contagem",
    menuLabel: "Terapia para TOC",
    seoTitle: "Tratamento do TOC em Contagem – MG | TCC e EPR | Caio Augusto",
    description:
      "Como funciona o tratamento do TOC com TCC e exposição com prevenção de resposta (EPR), passo a passo. Psicólogo no Eldorado, em Contagem, e online.",
    h1: "Como funciona o tratamento do",
    h1Accent: "TOC",
    lead:
      "O TOC convence a pessoa de que o ritual é a única forma de ficar segura. No tratamento, você aprende, aos poucos e com planejamento, a passar pela dúvida sem obedecer a ela.",
    facts: [
      { label: "Abordagem", value: "TCC com exposição e prevenção de resposta" },
      DEFAULT_FACTS_PRESENCIAL,
      DEFAULT_FACTS_ONLINE,
      DEFAULT_FACTS_SESSAO,
    ],
    content: `
## O que é o TOC

O transtorno obsessivo-compulsivo tem duas partes que se alimentam:

- **Obsessões:** pensamentos, imagens ou impulsos que invadem a cabeça sem convite e assustam. "E se eu deixei o gás ligado?", "e se eu contaminar alguém?", "e se eu fizer algo horrível?"
- **Compulsões:** o que a pessoa faz para aliviar. Podem ser visíveis, como lavar, conferir e arrumar, ou mentais, como repetir frases, rezar de um jeito exato e revisar lembranças.

Gostar de armário organizado não é TOC. E quase todo mundo tem pensamentos estranhos de vez em quando. No TOC, eles tomam tempo, causam sofrimento e passam a mandar na rotina.

> Ter um pensamento não é o mesmo que querer aquilo. O conteúdo das obsessões costuma ir contra o que a pessoa mais valoriza, e por isso assusta tanto. Você pode falar dele na sessão sem ser julgado.

## O tratamento, etapa por etapa

### 1. Avaliação e mapa

Levantamos quais são as obsessões, os rituais, as situações evitadas e quanto tempo isso ocupa no seu dia.

### 2. Entender o ciclo

A dúvida gera ansiedade. O ritual alivia. O alívio ensina ao cérebro que o ritual era necessário, e a dúvida volta mais forte. O tratamento mexe exatamente nesse ponto.

### 3. Lista em degraus

Montamos uma lista de situações, da mais tranquila à mais difícil, com uma nota de ansiedade para cada uma.

### 4. Exposição e prevenção de resposta (EPR)

É a parte central. Você se aproxima do que provoca a dúvida e deixa de fazer o ritual, começando pelos degraus mais baixos. Quem confere a porta dez vezes, por exemplo, pode combinar de conferir uma, sair e observar o que acontece com a ansiedade. Primeiro praticamos juntos, depois você repete entre as sessões.

Nada é feito de surpresa. Você conhece e aceita cada passo antes.

### 5. Trabalho com as interpretações

Discutimos ideias que dão força ao TOC, como "preciso ter certeza absoluta", "se eu pensei, é perigoso" e "se algo acontecer, a culpa será minha".

### 6. Orientação à família

Quem convive costuma ajudar do jeito que pode: responde à mesma pergunta várias vezes, lava de novo, evita certos assuntos. Sem querer, isso mantém o ciclo. Com a sua autorização, converso com a família sobre como apoiar sem participar dos rituais.

### 7. Plano para depois

O TOC pode dar sinais em fases de estresse ou mudança. Você termina o tratamento sabendo reconhecer esses sinais e o que fazer.

## O que dizem as pesquisas

A diretriz brasileira para adultos aponta a TCC com exposição e prevenção de resposta como um dos tratamentos de primeira linha ([Mathis e colegas, 2023](https://doi.org/10.47626/1516-4446-2023-3081)). Uma análise de 36 estudos, com 2.020 pacientes, encontrou efeito grande na redução dos sintomas. Os autores fazem um alerta: a qualidade dos estudos varia, e os resultados foram melhores nos que tinham pesquisadores ligados ao método ([Reid e colegas, 2021](https://doi.org/10.1016/j.comppsych.2021.152223)).

## E o remédio?

Alguns antidepressivos também são primeira linha para o TOC. A diretriz britânica (NICE) sugere oferecer a escolha entre remédio e TCC em casos moderados e os dois juntos em casos graves. Quem avalia e prescreve é o psiquiatra, e a terapia pode acontecer em paralelo.
`,
    faqs: [
      {
        q: "TOC tem cura?",
        a: "Muitas pessoas melhoram bastante e voltam a ter uma rotina com pouca interferência dos sintomas. Eles podem reaparecer em algumas fases, e por isso o tratamento inclui um plano para esses momentos. Nenhum profissional pode prometer cura.",
      },
      {
        q: "Vou ser obrigado a fazer algo que me apavora?",
        a: "Não. A exposição é planejada com você, começa pelo que dá um desconforto suportável e só avança com o seu acordo. Sentir alguma ansiedade faz parte do processo.",
      },
      {
        q: "Só tenho pensamentos, sem rituais visíveis. Pode ser TOC?",
        a: "Pode. Muitos rituais são mentais: revisar lembranças, repetir frases, buscar certeza na internet ou perguntar várias vezes a mesma coisa. Só uma avaliação consegue dizer se é TOC ou outro quadro.",
      },
      {
        q: "Quanto tempo dura o tratamento do TOC?",
        a: "Depende da intensidade e do quanto dá para praticar entre as sessões. Em casos moderados, a diretriz britânica (NICE) fala em mais de 10 horas de terapia. Revisamos a evolução juntos ao longo do processo.",
      },
    ],
    relatedArticles: ["como-parar-de-pensar-demais", "ansiedade-quando-procurar-psicologo", "o-que-e-terapia-cognitivo-comportamental"],
    serviceType: "Psicoterapia para transtorno obsessivo-compulsivo (TCC com exposição e prevenção de resposta)",
    areaServed: ["Contagem", "Belo Horizonte", "Betim"],
  },
  {
    slug: "terapia-para-fobia-social-contagem",
    nome: "Tratamento da fobia social em Contagem",
    menuLabel: "Terapia para fobia social",
    seoTitle: "Tratamento da Fobia Social em Contagem – MG | Caio Augusto",
    description:
      "Como funciona o tratamento da fobia social (ansiedade social) com TCC, do mapa do medo aos testes na vida real. Eldorado, em Contagem, e online.",
    h1: "Como funciona o tratamento da",
    h1Accent: "fobia social",
    lead:
      "Falar em reunião, comer na frente dos outros, entrar em uma sala cheia. Na fobia social, também chamada de ansiedade social, situações comuns parecem uma prova com plateia.",
    facts: [
      { label: "Abordagem", value: "Terapia Cognitivo-Comportamental" },
      DEFAULT_FACTS_PRESENCIAL,
      DEFAULT_FACTS_ONLINE,
      DEFAULT_FACTS_SESSAO,
    ],
    content: `
## Timidez ou fobia social?

A timidez incomoda, mas a pessoa costuma se soltar com o tempo e fazer o que precisa. Na fobia social, o medo de ser avaliado é intenso, dura seis meses ou mais e começa a decidir por você:

- recusar promoção, curso ou festa para não se expor
- passar dias sofrendo antes de uma apresentação
- evitar ligar, comer ou assinar na frente de outras pessoas
- tremer, corar, suar ou "dar branco", com medo de que percebam
- repassar a conversa depois, procurando o que saiu errado

Introversão é outra coisa: preferir ambientes calmos não é um problema a tratar.

## O que mantém o medo

O modelo da TCC para ansiedade social olha para três momentos:

- **Antes:** a cabeça ensaia o desastre.
- **Durante:** a atenção se volta para dentro ("estou vermelho? minha voz tremeu?"), e entram os truques de proteção, como decorar frases, evitar o olhar e segurar o copo com as duas mãos. Uma revisão de pesquisas indica que esses truques ajudam a manter o medo, porque a pessoa nunca descobre que daria conta sem eles ([Piccirillo e colegas, 2016](https://doi.org/10.1016/j.beth.2015.11.005)).
- **Depois:** o replay, editado para mostrar só as falhas.

## O tratamento, etapa por etapa

### 1. Avaliação e mapa

Escolhemos uma situação recente e desenhamos os três momentos: o que você previu, para onde foi a atenção, o que fez para se proteger.

### 2. Experimentos na sessão

Testamos, em conversas curtas, a diferença entre prestar atenção em si e prestar atenção no outro. A diferença costuma surpreender.

### 3. Treino de atenção

Você pratica voltar o foco para fora: o que a pessoa está dizendo, a cor da parede, a música do lugar. É um treino, com repetição e em situações fáceis primeiro.

### 4. Testar as previsões

"Vou gaguejar e vão rir" vira uma hipótese para conferir. Se você topar, podemos gravar um trecho em vídeo, só para uso na sessão, e comparar como você imaginou que estava com como de fato apareceu.

### 5. Vida real, em degraus

Pedir informação, discordar em um grupo pequeno, falar primeiro na reunião. Cada passo é combinado, feito e conversado na sessão seguinte.

### 6. Lembranças e crenças

Algumas pessoas carregam uma cena antiga de humilhação ou uma ideia fixa ("eu sou estranho"). Quando isso pesa, também trabalhamos aí.

### 7. Manutenção

Fechamos com um plano para continuar praticando, porque voltar a evitar é tentador.

## O que dizem as pesquisas

Uma análise de 101 estudos, com 13.164 participantes, comparou remédios e terapias para ansiedade social em adultos. A TCC individual teve o maior efeito em comparação com a lista de espera ([Mayo-Wilson e colegas, 2014](https://doi.org/10.1016/S2215-0366%2814%2970329-3)). A [diretriz britânica (NICE)](https://www.nice.org.uk/guidance/cg159) recomenda uma TCC individual feita especificamente para esse quadro como primeira opção.

Medicamentos também podem ajudar, e essa avaliação é do psiquiatra. Se a ansiedade aparece em várias áreas da vida, veja também a página de [terapia para ansiedade](/terapia-para-ansiedade-contagem).
`,
    faqs: [
      {
        q: "Vou ter que falar em público logo no começo?",
        a: "Não. Começamos por situações com desconforto baixo e avançamos no seu ritmo. Se falar em público não faz parte da sua vida nem dos seus planos, talvez nem entre na lista.",
      },
      {
        q: "Fazer terapia online não é uma forma de fugir?",
        a: "Pode ser um bom começo para quem ainda não consegue ir ao consultório. Como o tratamento depende de praticar em situações reais, combinamos tarefas fora da tela e, se fizer sentido, sessões presenciais.",
      },
      {
        q: "Quanto tempo dura o tratamento da fobia social?",
        a: "Na diretriz britânica (NICE), um dos protocolos indicados tem até 14 sessões mais longas, ao longo de cerca de quatro meses. No consultório, a duração depende dos seus objetivos e do quanto dá para praticar.",
      },
      {
        q: "E se eu travar na primeira sessão?",
        a: "Acontece, e não atrapalha. Você não precisa preparar nada nem falar bonito. Eu faço perguntas, vamos com calma, e o próprio travar já ajuda a entender o que acontece.",
      },
    ],
    relatedArticles: ["ansiedade-quando-procurar-psicologo", "distorcoes-cognitivas", "como-dizer-nao"],
    serviceType: "Psicoterapia para fobia social / ansiedade social (Terapia Cognitivo-Comportamental)",
    areaServed: ["Contagem", "Belo Horizonte", "Betim"],
  },
  {
    slug: "terapia-para-tdah-contagem",
    nome: "Tratamento do TDAH em Contagem",
    menuLabel: "Terapia para TDAH",
    seoTitle: "Tratamento do TDAH em Contagem – MG | TCC | Caio Augusto",
    description:
      "Como funciona o tratamento do TDAH em adolescentes e adultos: diagnóstico, estratégias da TCC e o papel do remédio. Contagem (Eldorado) e online.",
    h1: "Como funciona o tratamento do",
    h1Accent: "TDAH",
    lead:
      "Quem tem TDAH geralmente sabe o que precisa fazer. O difícil é começar, continuar e terminar. O tratamento trabalha com estratégias práticas para isso e costuma envolver mais de um profissional.",
    facts: [
      { label: "Abordagem", value: "Terapia Cognitivo-Comportamental" },
      DEFAULT_FACTS_PRESENCIAL,
      DEFAULT_FACTS_ONLINE,
      DEFAULT_FACTS_SESSAO,
    ],
    content: `
## Antes do tratamento, o diagnóstico

Todo mundo perde a chave e esquece compromisso. No TDAH, a desatenção, a inquietação ou a impulsividade vêm desde a infância, aparecem em mais de um ambiente (casa, escola, trabalho) e causam prejuízo de verdade.

Um vídeo de rede social pode levantar a dúvida, mas não fecha diagnóstico. Ansiedade, depressão, noites mal dormidas e esgotamento também bagunçam a atenção. A avaliação considera a sua história de vida, exemplos concretos do dia a dia e, quando ajuda, informações da família e testes. Se você ainda não passou por isso, conversamos sobre o caminho e sobre quais profissionais envolver.

## O tratamento, etapa por etapa

### 1. Entender o TDAH em você

Duas pessoas com o mesmo diagnóstico podem ter problemas bem diferentes. Mapeamos onde ele mais custa: prazos, dinheiro, trânsito, brigas em casa, estudo.

### 2. Um sistema só

Agenda, bloco, três aplicativos e papel na geladeira costumam competir entre si. Escolhemos um lugar para compromissos e um para tarefas, e treinamos o hábito de consultar.

### 3. Tarefas e tempo

Aprendemos a quebrar tarefas até ficarem óbvias, estimar quanto demoram e decidir o que vem primeiro. O artigo [como parar de procrastinar](/artigos/como-parar-de-procrastinar) traz algumas dessas técnicas.

### 4. Ambiente e distração

Em vez de depender da força de vontade, mudamos o entorno: celular longe, blocos curtos de trabalho com pausa, um papel ao lado para anotar a ideia que apareceu no meio.

### 5. O que você ouviu a vida toda

Anos de "preguiçoso", "avoado" e "se quisesse, conseguia" deixam marca. Trabalhamos os pensamentos de derrota que aparecem antes mesmo de a tarefa começar.

### 6. Emoções e impulsos

Responder antes de pensar, comprar no impulso, explodir por pouco. Treinamos formas de ganhar alguns segundos entre a vontade e a ação.

### 7. Manutenção

Todo sistema falha em algum momento. A agenda abandonada em fevereiro entra na conversa como informação, sem bronca, e ajustamos o que não funcionou.

## Terapia e remédio

A medicação tem um papel importante no TDAH, e quem avalia, prescreve e acompanha é o médico. O remédio pode melhorar a atenção, mas não ensina a planejar a semana. A [diretriz britânica (NICE)](https://www.nice.org.uk/guidance/ng87) sugere considerar o tratamento sem remédio para adultos que preferem não usar, não se adaptaram ou continuam com dificuldades mesmo medicados.

## O que dizem as pesquisas

- Em um estudo com 86 adultos que já usavam medicação e ainda tinham sintomas, 53% melhoraram de forma clara com 12 sessões de TCC, contra 23% no grupo que recebeu relaxamento e orientação ([Safren e colegas, 2010](https://doi.org/10.1001/jama.2010.1192)).
- Uma análise mais recente, com 113 estudos, encontrou resultado mais consistente para os medicamentos. A TCC melhorou os sintomas na avaliação dos profissionais, mas não na dos próprios pacientes ([Ostinelli e colegas, 2025](https://doi.org/10.1016/S2215-0366%2824%2900360-2)).

Traduzindo: a terapia ajuda, principalmente na organização e no que o TDAH deixou de consequência, e vale decidir com o médico se ela vem sozinha ou acompanhada.
`,
    faqs: [
      {
        q: "Preciso já ter o diagnóstico para começar?",
        a: "Não. Dá para começar pela dificuldade que você tem hoje, como prazos, organização ou impulsividade, enquanto a avaliação é feita com calma.",
      },
      {
        q: "Dá para tratar TDAH sem remédio?",
        a: "Algumas pessoas escolhem esse caminho ou não podem usar a medicação, e a terapia oferece estratégias úteis. Os estudos mostram resultado mais consistente dos medicamentos nos sintomas centrais, então vale conversar com um médico antes de decidir.",
      },
      {
        q: "Atende adolescentes com TDAH?",
        a: "Sim, a partir de 12 anos, com autorização e participação dos responsáveis no início. O trabalho costuma incluir estudos, rotina e acordos em casa, sempre respeitando o sigilo do adolescente.",
      },
      {
        q: "E se eu esquecer da sessão?",
        a: "Pode acontecer, e isso vira assunto do tratamento: descobrimos onde o lembrete falhou e mudamos o sistema. As regras de falta e remarcação são combinadas no começo do atendimento.",
      },
    ],
    relatedArticles: ["como-parar-de-procrastinar", "como-definir-metas-e-cumprir", "tecnicas-de-regulacao-emocional"],
    serviceType: "Psicoterapia para TDAH em adolescentes e adultos (Terapia Cognitivo-Comportamental)",
    areaServed: ["Contagem", "Belo Horizonte", "Betim"],
  },
  {
    slug: "terapia-para-autoestima-contagem",
    nome: "Terapia para autoestima em Contagem",
    menuLabel: "Terapia para autoestima",
    seoTitle: "Terapia para Autoestima em Contagem – MG | TCC | Caio Augusto",
    description:
      "Como funciona a terapia para autoestima com TCC: de onde vem a autocrítica, o que a mantém e como mudar. Psicólogo no Eldorado, em Contagem, e online.",
    h1: "Como funciona a terapia para",
    h1Accent: "autoestima",
    lead:
      "Baixa autoestima é um jeito de se enxergar aprendido ao longo da vida. Na terapia, esse jeito vira assunto: de onde veio, o que o mantém e o que pode mudar.",
    facts: [
      { label: "Abordagem", value: "Terapia Cognitivo-Comportamental" },
      DEFAULT_FACTS_PRESENCIAL,
      DEFAULT_FACTS_ONLINE,
      DEFAULT_FACTS_SESSAO,
    ],
    content: `
## Como a baixa autoestima aparece

Nem sempre ela tem cara de tristeza. Às vezes parece gentileza demais, esforço demais ou silêncio:

- pedir desculpas por ocupar espaço
- não se candidatar porque "tem gente melhor"
- receber um elogio e responder com um defeito
- aceitar pouco em amizades, namoro ou trabalho
- depender da aprovação dos outros para saber se foi bem
- lembrar de um erro de anos atrás e esquecer o acerto de ontem

Baixa autoestima não é um diagnóstico. Ela pode vir sozinha ou junto com depressão e ansiedade, e por isso começamos por uma avaliação.

## Por que ela se mantém

Experiências como críticas constantes, comparações, bullying ou cobrança levam a uma conclusão sobre si, do tipo "não sou bom o bastante". Para conviver com ela, a pessoa cria regras: "se eu agradar todo mundo, ninguém percebe", "se eu não tentar, não falho".

O problema é que as regras protegem a conclusão. Quem não tenta nunca descobre que conseguiria. Quem agrada a todos atribui o carinho ao esforço, e a dúvida continua.

## O trabalho, etapa por etapa

### 1. História e avaliação

Conversamos sobre como essa visão de você se formou e onde ela mais atrapalha hoje.

### 2. A conclusão e as regras, no papel

Escrever "eu sou ___" e "se eu não ___, então ___" costuma ser desconfortável e revelador. Lida em voz alta, a regra pode ser discutida.

### 3. Testar previsões

Se a previsão é "vão rir da minha pergunta", planejamos uma pergunta e conferimos. A mudança costuma vir mais dessas experiências do que de argumentos.

### 4. Responder à autocrítica

Você aprende a notar a voz crítica e a responder com a honestidade que usaria com um colega. Nada de repetir no espelho frases em que você não acredita. Escrevi sobre isso em [autocobrança excessiva](/artigos/autocobranca-e-perfeccionismo).

### 5. Registrar o que costuma passar batido

Durante algumas semanas, você anota o que fez bem, com data e fato. A memória de quem se critica muito é um arquivo incompleto, e esse registro ajuda a completar.

### 6. Mudar o que você aceita

Dizer não, pedir, discordar, escolher. A forma de se tratar aparece nas relações, e por isso a [dificuldade de dizer não](/artigos/como-dizer-nao) entra com frequência no trabalho.

### 7. Nova regra e plano

No fim, você formula uma regra mais justa para viver e um plano para os dias em que a antiga voltar.

## O que dizem as pesquisas

O modelo mais usado na TCC para baixa autoestima foi proposto pela psicóloga britânica Melanie Fennell. Uma revisão encontrou oito estudos com adultos que usaram esse modelo. O efeito foi grande em sessões semanais e pequeno em oficinas de um dia ([Kolubinski e colegas, 2018](https://doi.org/10.1016/j.psychres.2018.06.025)). São poucos estudos, e a melhora foi medida por questionários respondidos pelos próprios participantes.

Uma análise maior, com 119 estudos de vários tipos de intervenção em adultos, encontrou efeito mais modesto ([Niveau e colegas, 2021](https://doi.org/10.1016/j.jrp.2021.104131)).

O ponto de chegada é poder errar, ouvir uma crítica ou levar um não sem que isso vire uma sentença sobre quem você é. (Se achar o máximo é opcional.)
`,
    faqs: [
      {
        q: "Baixa autoestima é motivo para fazer terapia?",
        a: "Sim. Você não precisa ter um diagnóstico nem esperar piorar. Se a forma como você se vê limita escolhas, relações ou trabalho, já há o que trabalhar.",
      },
      {
        q: "Terapia para autoestima não deixa a pessoa arrogante?",
        a: "Não é esse o caminho. A ideia é se avaliar com mais justiça, reconhecendo qualidades e limites. Quem se enxerga assim costuma precisar provar menos coisas para os outros.",
      },
      {
        q: "Quanto tempo leva?",
        a: "Depende de há quanto tempo essa visão existe e do quanto ela afeta a sua vida. Combinamos objetivos concretos no início, como \"apresentar minha ideia na reunião\", e acompanhamos por eles.",
      },
      {
        q: "Serve para adolescentes?",
        a: "Sim, a partir de 12 anos. Comparação, aparência e aceitação no grupo pesam muito nessa fase. Os responsáveis participam do início e autorizam o atendimento, com respeito ao sigilo do adolescente.",
      },
    ],
    relatedArticles: ["autocobranca-e-perfeccionismo", "como-dizer-nao", "distorcoes-cognitivas"],
    serviceType: "Psicoterapia para autoestima (Terapia Cognitivo-Comportamental)",
    areaServed: ["Contagem", "Belo Horizonte", "Betim"],
  },
  {
    slug: "terapia-para-estresse-contagem",
    nome: "Tratamento do estresse em Contagem",
    menuLabel: "Terapia para estresse",
    seoTitle: "Terapia para Estresse em Contagem – MG | TCC | Caio Augusto",
    description:
      "Como funciona o tratamento do estresse com TCC: rever demandas, treinar a resposta do corpo e recuperar o descanso. Eldorado, em Contagem, e online.",
    h1: "Como funciona o tratamento do",
    h1Accent: "estresse",
    lead:
      "Estresse é a resposta do corpo quando as exigências passam do que você consegue dar conta. Por um tempo, ele ajuda. Quando vira estado permanente, a conta chega no sono, na paciência e na saúde.",
    facts: [
      { label: "Abordagem", value: "Terapia Cognitivo-Comportamental" },
      DEFAULT_FACTS_PRESENCIAL,
      DEFAULT_FACTS_ONLINE,
      DEFAULT_FACTS_SESSAO,
    ],
    content: `
## Quando o estresse passou do ponto

- acordar cansado e já atrasado para o dia
- irritação com coisas pequenas e com quem não tem culpa
- dor de cabeça, tensão no pescoço ou no maxilar, estômago ruim
- dificuldade para desligar, mesmo de folga
- esquecer tarefas simples e perder o fio da conversa
- comer, beber ou rolar a tela para aguentar o fim do dia

Estresse, sozinho, não é um diagnóstico. Por trás dele pode haver ansiedade, depressão ou [burnout](/artigos/burnout-sinais-de-esgotamento), ligado especificamente ao trabalho. A avaliação ajuda a separar. Dor no peito, falta de ar e palpitações pedem consulta médica primeiro.

## O tratamento, etapa por etapa

### 1. Inventário

Colocamos no papel tudo o que está pesando: trabalho, casa, dinheiro, cuidado com filhos ou pais, saúde. Só de ver a lista inteira, muita gente entende por que está assim.

### 2. Duas colunas

Separamos o que dá para mudar do que, por enquanto, não dá. Cada coluna pede um tipo de técnica, e é por aí que dividimos o trabalho.

### 3. Mexer nas demandas

Para o que dá para mudar, usamos resolução de problemas: definir a questão, listar saídas, escolher uma, testar. Aqui entram renegociar prazo, dividir tarefas em casa e [aprender a dizer não](/artigos/como-dizer-nao).

### 4. Mexer na resposta

Para o que não muda agora, trabalhamos os pensamentos que aumentam a pressão ("se eu não fizer, ninguém faz") e treinamos formas de baixar a ativação do corpo, como respiração lenta e relaxamento muscular.

### 5. Recuperação de verdade

Descanso também se planeja: sono, movimento, gente de quem você gosta e algum tempo sem função nenhuma. Se o sono já está ruim há semanas, veja [como funciona o tratamento da insônia](/terapia-para-insonia-contagem).

### 6. Plano para a próxima fase difícil

Ela vem: fechamento de mês, fim de semestre, doença na família. Você termina com uma lista dos seus primeiros sinais e do que cortar antes de chegar ao limite.

## O que a terapia não resolve sozinha

Jornada abusiva, assédio e equipe reduzida pela metade são problemas do trabalho, e respirar fundo não conserta nenhum deles. A terapia pode ajudar você a se proteger, a pesar opções e a decidir o próximo passo, inclusive o de procurar apoio médico, sindical ou jurídico.

## O que dizem as pesquisas

- Uma análise de 36 estudos sobre estresse no trabalho, com 2.847 pessoas, encontrou os maiores efeitos nos programas baseados em TCC ([Richardson e Rothstein, 2008](https://doi.org/10.1037/1076-8998.13.1.69)).
- Uma revisão Cochrane de 117 estudos com profissionais de saúde indica que aprender a lidar com o estresse, relaxar e se exercitar podem reduzir os sintomas por até um ano. Os autores classificam a certeza dessa evidência como baixa ([Tamminga e colegas, 2023](https://doi.org/10.1002/14651858.CD002892.pub6)).
`,
    faqs: [
      {
        q: "Qual a diferença entre estresse e ansiedade?",
        a: "O estresse costuma ter uma causa visível e diminuir quando ela passa. A ansiedade pode continuar mesmo sem motivo claro e olha mais para o futuro. Os dois aparecem juntos com frequência, e a avaliação ajuda a entender o que predomina.",
      },
      {
        q: "Meu caso é estresse ou burnout?",
        a: "O burnout está ligado ao trabalho e combina exaustão, distanciamento e sensação de render menos. Se o descanso já não recupera você e a ideia de trabalhar causa aversão, vale uma avaliação sem demora.",
      },
      {
        q: "Preciso me afastar do trabalho?",
        a: "Nem sempre. Essa decisão depende da gravidade e passa por avaliação médica. Na terapia, conversamos sobre o que é possível ajustar e encaminho para o médico quando percebo que é preciso.",
      },
      {
        q: "Não tenho tempo para terapia. E agora?",
        a: "É uma queixa comum entre quem mais precisa parar. São 50 a 60 minutos, em geral uma vez por semana, e a opção online elimina o deslocamento.",
      },
    ],
    relatedArticles: ["burnout-sinais-de-esgotamento", "como-dizer-nao", "insonia-o-que-fazer"],
    serviceType: "Psicoterapia para estresse e sobrecarga (Terapia Cognitivo-Comportamental)",
    areaServed: ["Contagem", "Belo Horizonte", "Betim"],
  },
  {
    slug: "terapia-para-insonia-contagem",
    nome: "Tratamento da insônia em Contagem",
    menuLabel: "Terapia para insônia",
    seoTitle: "Tratamento da Insônia em Contagem – MG | TCC | Caio Augusto",
    description:
      "Como funciona o tratamento da insônia com TCC-I: diário do sono, ajuste do tempo na cama e plano para recaídas. Eldorado, em Contagem, e online.",
    h1: "Como funciona o tratamento da",
    h1Accent: "insônia",
    lead:
      "Depois de semanas dormindo mal, muita gente fica alerta só de deitar. A Terapia Cognitivo-Comportamental para insônia, a TCC-I, trabalha os hábitos e os pensamentos que mantêm esse ciclo.",
    facts: [
      { label: "Abordagem", value: "TCC para insônia (TCC-I)" },
      DEFAULT_FACTS_PRESENCIAL,
      DEFAULT_FACTS_ONLINE,
      DEFAULT_FACTS_SESSAO,
    ],
    content: `
## Quando vale procurar tratamento

- você demora a pegar no sono, acorda no meio da noite ou desperta antes da hora
- isso acontece três noites ou mais por semana
- o dia seguinte vem com cansaço, irritação ou dificuldade de concentração
- a preocupação com a noite começa ainda à tarde
- você já mudou os hábitos e continua dormindo mal

Quando esse quadro passa de três meses, a diretriz brasileira fala em insônia crônica ([Drager e colegas, 2023](https://doi.org/10.1055/s-0043-1776281)). Você não precisa esperar esse prazo para pedir ajuda.

Se a dificuldade é nesta noite, comece por [o que fazer quando você não consegue dormir](/artigos/insonia-o-que-fazer).

## O tratamento, etapa por etapa

### 1. Avaliação

Conversamos sobre quando a insônia começou, os seus horários, o trabalho, a saúde, os remédios, o café e o álcool. Também procuro sinais de ansiedade, depressão e de outros problemas do sono, que podem precisar de avaliação médica.

### 2. Diário do sono

Por uma ou duas semanas, você anota de manhã a hora em que deitou, quanto acha que demorou para dormir, quantas vezes acordou e quando levantou. Leva poucos minutos e mostra de onde o tratamento deve partir.

### 3. A cama volta a ser lugar de dormir

Com o tempo, quem passa horas acordado na cama aprende a ficar alerta nela. Para desfazer isso, você deita quando está com sono, levanta se ele não vem e acorda no mesmo horário todos os dias. O nome técnico é controle de estímulos.

### 4. Ajuste do tempo na cama

Imagine alguém que fica nove horas na cama e dorme seis. Por um período, essa pessoa combina um horário mais curto, próximo do que dorme de verdade. Quando o sono fica mais contínuo, o tempo aumenta aos poucos.

No começo, essa etapa pode dar mais sono durante o dia. Por isso, planejamos juntos e levamos em conta a direção e o trabalho. Ela pode não servir para quem trabalha em turnos, dirige ou opera máquinas no trabalho, tem epilepsia ou já teve episódios de mania. Nesses casos, usamos outras partes do tratamento.

> Não faça essa etapa por conta própria. Ela depende de avaliação e de acompanhamento.

### 5. Pensamentos que mantêm o alerta

"Se eu não dormir agora, amanhã está perdido." Quanto maior a cobrança, mais difícil fica dormir. Examinamos essas ideias com base no seu diário e no que aconteceu de fato depois das noites ruins.

### 6. Desacelerar

Treinamos relaxamento e um horário, mais cedo, para cuidar das preocupações. Luz, café, álcool e telas entram como apoio.

### 7. Plano para as próximas noites ruins

Elas vão acontecer de vez em quando. Você termina sabendo o que fazer nos primeiros dias, para que uma semana difícil não vire meses.

## O que dizem as pesquisas

As diretrizes do Brasil e da Europa indicam a TCC-I como primeira escolha para a insônia crônica em adultos ([Drager e colegas, 2023](https://doi.org/10.1055/s-0043-1776281); [Riemann e colegas, 2023](https://doi.org/10.1111/jsr.14035)).

- Uma revisão de 20 estudos, com 1.162 adultos, comparou a TCC-I com grupos sem tratamento ativo. Quem fez a TCC-I passou a dormir cerca de 19 minutos mais rápido e a ficar 26 minutos a menos acordado durante a noite. O tempo total de sono quase não mudou logo após o tratamento: o ganho foi um sono mais contínuo ([Trauer e colegas, 2015](https://doi.org/10.7326/M14-2841)).
- Em um estudo da USP com 227 adultos, a gravidade da insônia caiu com seis sessões de TCC em grupo, e a melhora continuava seis meses depois ([El Rafihi-Ferreira e colegas, 2024](https://doi.org/10.1037/ccp0000881)).
- Um estudo com 65 adultos comparou seis sessões de TCC-I por vídeo e no consultório. O resultado por vídeo não ficou atrás do presencial ([Arnedt e colegas, 2021](https://doi.org/10.1093/sleep/zsaa136)).

São médias. O resultado varia de pessoa para pessoa, e nem todos melhoram com a TCC-I.

## E o remédio?

Pode ter lugar no tratamento, e quem decide é o médico. Se você já usa algum, não pare nem mude a dose por conta própria, porque a retirada pode precisar ser gradual. A terapia pode acontecer ao mesmo tempo.

## Quando passar pelo médico

Marque uma consulta se você ronca alto e tem pausas na respiração, sente uma vontade incômoda de mexer as pernas à noite ou dorme sem querer durante o dia. Faça o mesmo se dorme muito pouco sem sentir falta e com energia fora do comum.
`,
    faqs: [
      {
        q: "Quantas sessões dura o tratamento da insônia?",
        a: "Os programas de TCC para insônia costumam ter de quatro a oito sessões. Pode levar mais tempo quando há ansiedade, depressão ou outra questão junto. Revisamos o seu diário ao longo do processo para decidir os próximos passos.",
      },
      {
        q: "Preciso fazer exame do sono antes?",
        a: "Na maioria dos casos, não. A insônia é identificada pela conversa clínica e pelo diário. A polissonografia, que é o exame do sono, costuma ser pedida quando o médico suspeita de outro problema, como apneia, ou quando o tratamento não funciona.",
      },
      {
        q: "Já fiz tudo de higiene do sono e não adiantou. E agora?",
        a: "Isso é comum. Para a insônia crônica, a diretriz brasileira não recomenda a higiene do sono como único tratamento. Na TCC-I, ela é só um apoio, e o trabalho principal está nas outras etapas.",
      },
      {
        q: "O tratamento da insônia pode ser online?",
        a: "Pode. As etapas são as mesmas: você preenche o diário em casa e conversamos sobre ele na sessão, por vídeo. Também dá para combinar sessões online e presenciais.",
      },
      {
        q: "Atende adolescentes com insônia?",
        a: "Sim, a partir de 12 anos, com autorização dos responsáveis. Nessa idade, o sono costuma chegar mais tarde, e a avaliação ajuda a separar isso de uma insônia. Os estudos com adolescentes mostram bons resultados, mas são menos numerosos do que os com adultos.",
      },
    ],
    relatedArticles: ["insonia-o-que-fazer", "como-parar-de-pensar-demais", "ansiedade-quando-procurar-psicologo"],
    serviceType: "Psicoterapia para insônia (Terapia Cognitivo-Comportamental para insônia, TCC-I)",
    areaServed: ["Contagem", "Belo Horizonte", "Betim"],
  },
  {
    slug: "terapia-para-desenvolvimento-emocional-contagem",
    nome: "Terapia para desenvolvimento emocional em Contagem",
    menuLabel: "Terapia para desenvolvimento emocional",
    seoTitle: "Terapia para Desenvolvimento Emocional em Contagem – MG",
    description:
      "Como funciona a terapia para quem quer se conhecer melhor, lidar com as emoções e viver de acordo com seus valores. Eldorado, em Contagem, e online.",
    h1: "Como funciona a terapia para",
    h1Accent: "desenvolvimento emocional",
    lead:
      "Há quem procure terapia sem ter um transtorno: para se entender melhor, brigar menos, decidir com mais clareza ou parar de repetir a mesma história. Também dá para trabalhar isso com método.",
    facts: [
      { label: "Abordagem", value: "Terapia Cognitivo-Comportamental" },
      DEFAULT_FACTS_PRESENCIAL,
      DEFAULT_FACTS_ONLINE,
      DEFAULT_FACTS_SESSAO,
    ],
    content: `
## Para quem faz sentido

- você reage de um jeito e se arrepende dez minutos depois
- tem dificuldade para dizer o que sente, ou só percebe quando explode
- está em uma fase de mudança: carreira, casamento, filhos, separação, cidade nova
- cumpre tudo o que esperam de você e não sabe bem o que quer
- repete o mesmo tipo de conflito com pessoas diferentes

Se na avaliação aparecer algo que peça outro cuidado, como depressão ou ansiedade, conversamos sobre isso e ajustamos o plano.

## O trabalho, etapa por etapa

### 1. Transformar "quero me conhecer" em objetivo

Autoconhecimento é um bom motivo e um objetivo difícil de acompanhar. Nas primeiras sessões, buscamos exemplos: o que estaria diferente em uma terça-feira comum se a terapia desse certo?

### 2. Observar os seus padrões

Por algumas semanas, você anota situações que mexeram com você: o que aconteceu, o que sentiu, o que pensou, o que fez. Com cinco ou seis registros, os padrões começam a aparecer.

### 3. Ampliar o vocabulário das emoções

"Estou mal" pode ser cansaço, ciúme, vergonha ou saudade, e cada um pede uma resposta. Treinamos nomear e regular, com técnicas como as do artigo sobre [regulação emocional](/artigos/tecnicas-de-regulacao-emocional).

### 4. Descobrir o que importa

Valores são direções, como ser um pai presente ou fazer um trabalho honesto. [Metas](/artigos/como-definir-metas-e-cumprir) são pontos no caminho. Quando as duas coisas estão claras, fica mais fácil recusar o que não combina.

### 5. Levar para a semana

Cada sessão termina com algo pequeno para experimentar: uma conversa adiada, um limite, uma tarde sem celular. O que acontece vira material para a sessão seguinte.

### 6. Cuidar das relações

Pedir sem acusar, ouvir sem preparar a defesa, discordar sem sumir. São habilidades, e melhoram com treino.

### 7. Revisar e encerrar

De tempos em tempos, voltamos aos exemplos do início e olhamos o que mudou. Terapia tem fim, e planejar esse fim faz parte do trabalho.

## O que dizem as pesquisas

- Habilidades emocionais podem ser treinadas: uma análise de 58 estudos sobre programas de inteligência emocional encontrou efeito moderado ([Mattingly e Kraiger, 2019](https://doi.org/10.1016/j.hrmr.2018.03.002)). Eram treinamentos, e não psicoterapia, então o dado serve como indício.
- A parceria entre terapeuta e paciente conta. Em 295 estudos, com mais de 30 mil pessoas, uma relação de confiança e acordo sobre os objetivos esteve associada a melhores resultados ([Flückiger e colegas, 2018](https://doi.org/10.1037/pst0000172)). Se algo na terapia não estiver bom para você, diga. Isso ajuda.

Fica de fora a promessa de "melhor versão em 21 dias". O que dá para combinar é um trabalho com direção, revisado com você.
`,
    faqs: [
      {
        q: "Preciso ter um problema para fazer terapia?",
        a: "Não. Muita gente começa por querer se entender, melhorar relações ou atravessar uma mudança. Basta ter algo que você gostaria que fosse diferente.",
      },
      {
        q: "Não sei explicar o que quero trabalhar. Tudo bem?",
        a: "Tudo bem. Descobrir isso é a primeira tarefa, e fazemos juntos a partir de situações concretas da sua semana.",
      },
      {
        q: "Com que frequência são as sessões?",
        a: "Em geral, uma vez por semana no início. Conforme os objetivos avançam, dá para espaçar.",
      },
      {
        q: "Como sei que já posso parar?",
        a: "Voltamos aos objetivos do começo e avaliamos juntos. Quando você consegue usar sozinho o que aprendeu, planejamos as últimas sessões. Também é possível voltar depois, se precisar.",
      },
    ],
    relatedArticles: ["tecnicas-de-regulacao-emocional", "como-definir-metas-e-cumprir", "como-dizer-nao"],
    serviceType: "Psicoterapia para desenvolvimento emocional e autoconhecimento",
    areaServed: ["Contagem", "Belo Horizonte", "Betim"],
  },
  {
    slug: "psicologo-para-adolescentes-contagem",
    nome: "Psicoterapia para adolescentes em Contagem",
    menuLabel: "Terapia para adolescentes",
    seoTitle: "Psicólogo para Adolescentes em Contagem – MG | Caio Augusto",
    description:
      "Terapia para adolescentes a partir de 12 anos: como os pais participam, autorização e sigilo. Presencial no Eldorado, em Contagem, e online.",
    h1: "Psicólogo para adolescentes em",
    h1Accent: "Contagem",
    lead:
      "Seu filho ou sua filha mudou, e você não sabe se é uma fase ou se precisa de ajuda. Veja como a terapia funciona a partir dos 12 anos, como a família participa e o que fica em sigilo.",
    facts: [
      { label: "Idade", value: "A partir de 12 anos" },
      DEFAULT_FACTS_PRESENCIAL,
      DEFAULT_FACTS_ONLINE,
      DEFAULT_FACTS_SESSAO,
    ],
    content: `
## É fase ou é hora de procurar ajuda?

Mudar de humor, querer mais privacidade e discordar dos pais faz parte da idade. A [Sociedade Brasileira de Pediatria](https://www.sbp.com.br/pediatria-para-familias/medicina-do-adolescente/saude-mental-na-adolescencia-o-que-os-pais-podem-fazer-e-quando-devem-procurar-ajuda/) orienta atenção quando as emoções ficam intensas, não passam e atrapalham a rotina.

Vale marcar uma conversa se você percebe:

- tristeza, irritação ou isolamento por mais de duas semanas
- preocupação constante, com dificuldade para relaxar
- abandono de amigos, esporte ou atividades de que gostava
- notas em queda ou sofrimento para ir à escola
- mudança grande no sono ou no apetite
- dores de cabeça ou de barriga frequentes, sem causa encontrada na consulta médica
- autocrítica pesada com a aparência ou o desempenho

Você não precisa saber o nome do problema. Entender isso faz parte da avaliação. Atendo adolescentes com [ansiedade](/terapia-para-ansiedade-contagem), [depressão](/terapia-para-depressao-contagem), [fobia social](/terapia-para-fobia-social-contagem), [TDAH](/terapia-para-tdah-contagem), [insônia](/terapia-para-insonia-contagem) e dificuldades de [autoestima](/terapia-para-autoestima-contagem).

## Como funciona, passo a passo

### 1. Primeiro contato com os responsáveis

Um dos responsáveis me chama no WhatsApp e diz a idade e, em poucas palavras, o que preocupa. Os detalhes ficam para a conversa. Nela, ouço a história, a rotina, a escola, a saúde e o que a família já tentou.

### 2. Autorização por escrito

Antes de começar, preciso da autorização assinada por pelo menos um responsável legal. É uma exigência da [Resolução 13/2022 do Conselho Federal de Psicologia](https://www.in.gov.br/en/web/dou/-/resolucao-n-13-de-15-de-junho-de-2022-408911936). Quando há dois responsáveis, o [CRP de Minas Gerais](https://acervodigital.crp04.org.br/wp-content/uploads/tainacan-items/9483/81536/Cartilha-Formei-e-agora.pdf) recomenda pedir a autorização de ambos.

### 3. Conversa com o adolescente

Reservo um momento só com o adolescente, para ouvir a versão dele. Explico como a terapia funciona e o que fica em sigilo. Também pergunto o que ele gostaria que mudasse, mesmo que seja diferente do que os pais esperam.

### 4. Sessões

As sessões são individuais e geralmente semanais no início. Partimos de situações da semana: a prova, a briga com um amigo, a vergonha de falar na frente da turma. Na [Terapia Cognitivo-Comportamental](/artigos/o-que-e-terapia-cognitivo-comportamental), o adolescente aprende a perceber o que pensa, sente e faz nessas horas. Depois, testa outras respostas entre uma sessão e outra.

### 5. Conversas com a família

Ao longo do processo, combinamos conversas com os responsáveis. O adolescente sabe antes que elas vão acontecer e o que pretendo dizer. Falamos de como ajudar em casa: rotina, limites, celular, estudos e o jeito de conversar.

### 6. Revisão

De tempos em tempos, revemos os objetivos. Assim, decidimos juntos se é hora de continuar, espaçar as sessões ou encerrar.

## O que fica em sigilo

O adolescente fala com mais liberdade quando confia no sigilo. Por isso, os detalhes das sessões ficam entre nós.

Aos responsáveis, comunico o estritamente essencial para que possam ajudar, como determina o [Código de Ética do psicólogo](https://site.cfp.org.br/wp-content/uploads/2012/07/codigo-de-etica-psicologia.pdf), no artigo 13.

- **Converso com os responsáveis sobre:** como a família pode ajudar, orientações para casa e a necessidade de consultar outro profissional
- **Fica com o adolescente:** o que ele conta sobre amizades, namoro, conflitos e sentimentos

Se houver risco importante para a saúde ou a segurança dele, aviso os responsáveis. Em algumas situações, a lei também obriga o psicólogo a comunicar as autoridades. Explico isso a todos logo no começo.

## Se ele não quer ir

É comum, principalmente quando a ideia parte dos pais. Algumas atitudes ajudam:

- conte o que você percebeu, sem rótulo: "Você tem dormido mal e parou de ver seus amigos. Isso me preocupa."
- convide para uma primeira conversa, sem exigir que ele continue
- explique que os detalhes da sessão ficam em sigilo
- deixe que ele participe das escolhas, como o horário e o formato, presencial ou online
- evite usar a terapia como castigo ou levar sem avisar

## O que dizem as pesquisas

Em um estudo com 74.589 estudantes brasileiros de 12 a 17 anos, três em cada dez tinham sinais de sofrimento emocional em um questionário de triagem ([Lopes e colegas, 2016](https://doi.org/10.1590/s01518-8787.2016050006690)).

- **Ansiedade:** em uma revisão com crianças e adolescentes, 49% dos que fizeram TCC já não tinham o transtorno de ansiedade principal logo após o tratamento. Entre os que esperavam ou não fizeram tratamento, foram 18%. A vantagem da TCC sobre outros tratamentos ainda é incerta ([James e colegas, 2020](https://doi.org/10.1002/14651858.CD013162.pub2)).
- **Confiança no terapeuta:** em 28 estudos, quanto melhor a relação do adolescente com o terapeuta, melhor tendia a ser o resultado ([Murphy e Hutton, 2018](https://doi.org/10.1111/jcpp.12767)).
- **Participação da família:** na depressão, incluir os responsáveis trouxe um ganho pequeno ([Dippel e colegas, 2022](https://doi.org/10.1111/papt.12392)). Na ansiedade, ainda não dá para saber se isso aumenta o resultado ([Cardy e colegas, 2020](https://doi.org/10.1007/s10567-020-00324-2)).

São médias. O resultado varia de pessoa para pessoa.

## Quando procurar também o médico

Mudança rápida de peso, dores que não passam, desmaios ou sono muito alterado pedem consulta com o pediatra ou o médico da família. Quando for o caso, também oriento a procura por um psiquiatra. A decisão sobre remédio é sempre do médico.
`,
    faqs: [
      {
        q: "A partir de qual idade você atende?",
        a: "A partir de 12 anos. Para crianças mais novas, procure um psicólogo que trabalhe com atendimento infantil.",
      },
      {
        q: "Preciso da autorização do pai e da mãe?",
        a: "A regra exige a autorização por escrito de pelo menos um responsável legal. O Conselho de Psicologia de Minas Gerais recomenda pedir a dos dois, quando houver. Se há separação ou guarda em discussão, me conte no primeiro contato.",
      },
      {
        q: "Os pais entram na sessão?",
        a: "As sessões costumam ser só com o adolescente. Os responsáveis participam do começo e de conversas combinadas ao longo do processo.",
      },
      {
        q: "Adolescente pode fazer terapia online?",
        a: "Pode, com a mesma autorização. Ele precisa de internet estável e de um lugar onde consiga falar sem que ninguém escute. Se isso for difícil em casa, o presencial costuma ser melhor.",
      },
      {
        q: "Tenho menos de 18 anos. Posso procurar você sozinho?",
        a: "Pode me escrever e contar o que está acontecendo, em poucas palavras. Para começar o acompanhamento, preciso da autorização de um responsável. Se for difícil falar em casa, um adulto de confiança da família ou da escola pode ajudar nessa conversa.",
      },
    ],
    relatedArticles: ["como-escolher-psicologo-em-contagem", "terapia-online-ou-presencial", "ansiedade-quando-procurar-psicologo"],
    serviceType: "Psicoterapia para adolescentes (Terapia Cognitivo-Comportamental)",
    areaServed: ["Contagem", "Belo Horizonte", "Betim"],
  },
  {
    slug: "terapia-cognitivo-comportamental-online",
    menuLabel: "TCC online",
    seoTitle: "TCC Online: Terapia Cognitivo-Comportamental | Caio Augusto",
    description:
      "Terapia Cognitivo-Comportamental online por videochamada, com sigilo e horário marcado. Psicólogo Caio Augusto Ferreira, CRP 04/79361.",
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

Adultos e adolescentes a partir de 12 anos (com autorização dos responsáveis) que buscam ajuda com:

- Ansiedade, crises de pânico e preocupação excessiva
- Tristeza persistente e desânimo
- Estresse, esgotamento e dificuldades no trabalho
- [Insônia](/terapia-para-insonia-contagem)
- Autoestima e relacionamentos

Compare os formatos em [Terapia online ou presencial: qual escolher?](/artigos/terapia-online-ou-presencial) Se ainda estiver escolhendo o profissional, veja [o que conferir e perguntar antes de marcar](/artigos/como-escolher-psicologo-em-contagem).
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
    relatedArticles: ["terapia-online-ou-presencial", "o-que-e-terapia-cognitivo-comportamental", "distorcoes-cognitivas"],
    serviceType: "Psicoterapia online (Terapia Cognitivo-Comportamental)",
    areaServed: ["Brasil"],
  },
  {
    slug: "psicologo-eldorado-contagem",
    menuLabel: "Psicólogo no Eldorado",
    seoTitle: "Psicólogo no Eldorado, Contagem – MG | Adultos e Adolescentes",
    description:
      "Consultório de psicologia no Eldorado, em Contagem – MG. Psicoterapia para adultos e adolescentes com Terapia Cognitivo-Comportamental.",
    nome: "Psicólogo para adultos e adolescentes no Eldorado",
    h1: "Psicólogo no Eldorado, em",
    h1Accent: "Contagem – MG",
    foto: true,
    lead:
      "Atendimento presencial para adultos e adolescentes a partir de 12 anos, na Av. João César de Oliveira. Um espaço reservado e acolhedor, com uma abordagem baseada em evidências científicas.",
    facts: [
      { label: "Endereço", value: "Av. João César de Oliveira, 1632" },
      { label: "Público", value: "Adultos e adolescentes a partir de 12 anos" },
      { label: "Abordagem", value: "Terapia Cognitivo-Comportamental" },
      DEFAULT_FACTS_SESSAO,
    ],
    content: `
## Psicoterapia para adultos

A vida adulta traz muitas demandas ao mesmo tempo: trabalho, relacionamentos, família, finanças e decisões importantes. A terapia é um espaço para entender o que está acontecendo com você e construir caminhos possíveis. Algumas demandas que atendo:

- [Ansiedade](/terapia-para-ansiedade-contagem), crises de pânico e preocupação excessiva
- [Depressão](/terapia-para-depressao-contagem), desânimo e perda de interesse
- [Estresse](/terapia-para-estresse-contagem), esgotamento e dificuldades no trabalho
- [Autoestima](/terapia-para-autoestima-contagem) e autocrítica excessiva
- [TOC](/terapia-para-toc-contagem) e pensamentos intrusivos
- [Fobia social](/terapia-para-fobia-social-contagem) e medo do julgamento dos outros
- [TDAH](/terapia-para-tdah-contagem) na vida adulta e dificuldade de organização
- [Insônia](/terapia-para-insonia-contagem) e preocupação com o sono
- Conflitos em relacionamentos e [desenvolvimento emocional](/terapia-para-desenvolvimento-emocional-contagem)

## Psicoterapia para adolescentes

A adolescência é uma fase de muitas mudanças, e nem sempre é fácil falar sobre o que se sente. Na terapia, o adolescente encontra um espaço seguro e sigiloso para lidar com ansiedade, pressão escolar, relações com amigos e família, autoestima e emoções intensas.

Atendo a partir de 12 anos. Os responsáveis participam do início do processo e recebem orientações quando necessário, sempre respeitando o sigilo do adolescente, dentro do que prevê o Código de Ética do psicólogo. Veja [como funciona a terapia para adolescentes](/psicologo-para-adolescentes-contagem), do primeiro contato ao sigilo.

## Como funciona o atendimento

- **Primeiro contato:** pelo WhatsApp ou pela agenda online, você escolhe um horário
- **Primeira sessão:** uma conversa de avaliação, para entender o que trouxe você até aqui e explicar como trabalho
- **Plano de tratamento:** definimos juntos os objetivos e a frequência das sessões, geralmente semanais no início
- **Acompanhamento:** revisamos a evolução ao longo do processo e ajustamos o que for preciso

## Como chegar

O consultório fica na **Av. João César de Oliveira, 1632, Eldorado, Contagem – MG, CEP 32310-000**. Fica em uma das principais avenidas de Contagem, com acesso prático para quem vem de outros bairros da cidade, de Belo Horizonte e de Betim.

Prefere não se deslocar? Também ofereço [Terapia Cognitivo-Comportamental online](/terapia-cognitivo-comportamental-online). Se estiver em dúvida, veja [as diferenças entre a terapia online e a presencial](/artigos/terapia-online-ou-presencial).
`,
    faqs: [
      {
        q: "Atende por plano de saúde?",
        a: "O atendimento é particular e eu dou recibo, que pode ser usado no Imposto de Renda e em pedidos de reembolso, conforme as regras do seu plano. Para informações sobre valores e formas de pagamento, chame no WhatsApp (31) 99887-9744.",
      },
      {
        q: "A partir de qual idade você atende?",
        a: "Atendo adultos e adolescentes a partir de 12 anos. No caso dos adolescentes, os responsáveis participam do primeiro contato e autorizam o início do acompanhamento.",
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
    relatedArticles: ["como-escolher-psicologo-em-contagem", "depressao-sinais-e-tratamento", "tecnicas-de-regulacao-emocional"],
    serviceType: "Psicoterapia para adultos e adolescentes",
    areaServed: ["Eldorado", "Contagem", "Belo Horizonte", "Betim"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
