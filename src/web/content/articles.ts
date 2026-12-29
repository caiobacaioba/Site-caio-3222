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
  updated?: string;      // opcional: data da última revisão grande do texto, AAAA-MM-DD
  readingMinutes: number;
  tags: string[];
  related?: string[];    // opcional: slugs dos artigos que aparecem em "Leia também"
  content: string;
};

export const articles: Article[] = [
  {
    slug: "como-definir-metas-e-cumprir",
    title: "Como definir metas para 2027 e conseguir cumprir",
    description:
      "Como definir metas para 2027 que cabem na sua semana: 8 passos com base na TCC, exemplos por área da vida e um modelo para copiar e preencher.",
    date: "2026-12-29",
    readingMinutes: 7,
    tags: ["Metas", "Hábitos"],
    related: ["como-parar-de-procrastinar", "autocobranca-e-perfeccionismo", "tecnicas-de-regulacao-emocional"],
    content: `
Para definir metas que você consiga cumprir, dê a cada uma cinco partes: um motivo que é seu, um comportamento que dá para ver, um tamanho possível, dia e hora marcados e um jeito de acompanhar. Se a sua lista para 2027 tem só o resultado ("ficar em forma", "guardar dinheiro"), faltam quatro.

Abaixo estão o passo a passo, exemplos por área da vida e um modelo para copiar.

## É verdade que só 8% cumprem as metas?

Todo fim de ano essa conta reaparece, em geral atribuída à Universidade de Scranton, nos Estados Unidos. O estudo que pesquisadores de lá publicaram em 2002 diz outra coisa: seis meses depois do Ano-Novo, 46% das pessoas que fizeram uma resolução relataram ter mantido a mudança. Entre as que também queriam mudar algo, mas deixaram para depois, foram 4% (Norcross e colegas, 2002).

Em um estudo sueco com 1.066 pessoas, 55% das que responderam um ano depois diziam ter mantido a resolução (Oscarsson e colegas, 2020). Os dois números dependem do que cada um contou sobre si, então cabe um desconto. Mesmo assim, estão longe de 8%.

Um detalhe do estudo de 2002 interessa aqui: depois da virada, quem se saiu bem usou mais estratégias cognitivo-comportamentais do que quem desistiu. Os passos deste texto vêm dessa linha.

## Por que algumas metas não saem do papel

Os motivos costumam ser bem menos dramáticos do que "falta de força de vontade":

- a meta descreve um resultado e não diz o que fazer na terça-feira;
- foi pensada para uma semana ideal, sem trânsito, gripe ou hora extra;
- depende de estar com vontade;
- é de outra pessoa (do chefe, da família, do vizinho que corre maratona);
- não prevê o que fazer depois da primeira falha.

## Quantas metas definir para o ano

Provavelmente menos do que cabem na sua lista. Em experimentos publicados em 2012, planejar quando, onde e como agir ajudou quem tinha uma meta só. Com várias ao mesmo tempo, o benefício em geral sumiu: ver tudo junto fez a execução parecer mais difícil e enfraqueceu o compromisso (Dalton e Spiller, 2012).

Uma saída prática é escolher uma ou duas para janeiro e deixar as outras em uma lista com data de revisão, como 1º de abril.

## 1. Comece pelo motivo

Pergunte "para que isso é importante para mim?" e insista na pergunta duas ou três vezes. "Quero fazer exercício" pode virar "quero ter fôlego para brincar com meu filho" ou "quero dormir melhor". Se a resposta honesta for "porque todo mundo faz", talvez essa meta possa sair da lista, e ela fica mais leve sem isso.

## 2. Troque o resultado por um comportamento

Resultado é o que você quer que aconteça. Comportamento é o que está na sua mão. Na Terapia Cognitivo-Comportamental (TCC), os objetivos da terapia passam pelo mesmo tratamento:

- "Guardar dinheiro" vira "transferir R$ 250 no dia 5, assim que o salário cair".
- "Ter mais condicionamento" vira "caminhar 20 minutos na terça e na quinta, depois do trabalho".
- "Ser mais sociável" vira "chamar um amigo para um café a cada quinze dias".

Um teste simples: outra pessoa conseguiria dizer, olhando de fora, se você fez ou não?

## 3. Escreva o que você vai fazer, em vez do que vai parar

No estudo sueco, quem formulou a meta como algo a fazer teve mais sucesso do que quem formulou como algo a evitar: 58,9% contra 47,1%. "Parar de mexer no celular à noite" deixa um buraco na rotina. "Às 22h, deixar o celular carregando na cozinha e levar um livro para a cama" já diz o que entra no lugar.

## 4. Acerte o tamanho

Uma revisão de 141 artigos mostrou que definir metas ajuda a mudar comportamentos, com efeito pequeno e consistente, e que metas mais desafiadoras funcionaram melhor (Epton e colegas, 2017). Desafiadora, porém, é diferente de impossível.

Dê uma nota de 0 a 10: qual a sua confiança de que faz isso **esta semana**, com a semana que você tem? Se der menos de 7, diminua até chegar lá. Vinte minutos viram dez, três dias viram dois. Quem está em um período de desânimo ou esgotamento precisa começar ainda menor, e isso faz parte do plano.

## 5. Marque dia, hora e lugar

Planos no formato "se acontecer X, então faço Y" foram avaliados em 94 testes, com efeito de médio a grande sobre o cumprimento de metas (Gollwitzer e Sheeran, 2006). A situação passa a funcionar como lembrete:

- "Se for terça e eu chegar em casa, então troco de roupa antes de sentar no sofá."
- "Se for dia 5, então faço a transferência durante o café."

## 6. Planeje o obstáculo antes que ele apareça

Pense no que tem mais chance de atrapalhar e escreva a resposta com antecedência: "se chover na terça, então faço o vídeo de alongamento na sala". Imaginar o obstáculo junto com o plano também foi testado: uma revisão com 21 estudos encontrou efeito de pequeno a médio (Wang e colegas, 2021).

## 7. Registre em algum lugar visível

Acompanhar o próprio progresso ajuda a chegar lá. Foi o que apontou uma análise de 138 estudos, com quase 20 mil participantes, e o efeito foi maior quando a pessoa anotava ou contava a alguém (Harkin e colegas, 2016). Pode ser um X no calendário da cozinha. Aplicativo com gráfico colorido é opcional.

## 8. Decida agora como vai voltar

Você vai falhar em algum dia, e convém ter combinado o que fazer. Um estudo sobre formação de hábitos encontrou uma média de 66 dias até o comportamento ficar automático, com uma variação enorme: de 18 a 254 dias, este último uma estimativa. Perder uma oportunidade não atrapalhou o processo de forma relevante (Lally e colegas, 2010).

Uma regra que cabe em um papelzinho: **faltei uma vez, volto na próxima data marcada, sem compensar em dobro.**

## Exemplos de metas para 2027 por área

A primeira parte é como a meta costuma aparecer. A segunda é a versão que dá para fazer em um dia comum. Troque números e horários pelos seus.

- **Saúde:** "cuidar mais de mim" vira "marcar a consulta de rotina até 15 de janeiro".
- **Sono:** "dormir melhor" vira "levantar às 6h30 todos os dias, inclusive no sábado".
- **Dinheiro:** "gastar menos" vira "anotar os gastos da semana no domingo, às 18h".
- **Estudos:** "estudar para o concurso" vira "resolver dez questões de segunda a quinta, às 19h30, na mesa da cozinha".
- **Trabalho:** "mudar de emprego" vira "atualizar o currículo até dia 10 e enviar dois por semana".
- **Leitura:** "ler mais" vira "ler cinco páginas depois do almoço".
- **Família:** "estar mais presente" vira "jantar sem celular na mesa às terças e quintas".
- **Descanso:** "desacelerar" vira "deixar dois domingos por mês sem compromisso marcado".

## Modelo de meta para copiar

Cole no bloco de notas e preencha uma vez para cada meta:

- **Motivo:** isso é importante para mim porque...
- **Comportamento:** eu vou...
- **Quando e onde:** no dia..., às..., em...
- **Confiança:** nota de 0 a 10 (abaixo de 7, diminua o tamanho)
- **Se, então:** se acontecer..., então eu...
- **Obstáculo:** se... atrapalhar, então eu...
- **Registro:** vou marcar em...
- **Revisão:** todo dia... do mês

### Um exemplo preenchido

- **Motivo:** quero chegar menos cansado ao fim do dia.
- **Comportamento:** caminhar 20 minutos, terça e quinta.
- **Confiança:** 8 de 10.
- **Se, então:** se for terça ou quinta e eu sair do trabalho, então desço do ônibus dois pontos antes.
- **Obstáculo:** chuva. Resposta: alongamento em casa, 10 minutos.
- **Registro:** X no calendário.
- **Revisão:** todo dia 30, quinze minutos, para ajustar o que não funcionou.

## E as metas SMART?

O modelo SMART pede metas específicas, mensuráveis, alcançáveis, relevantes e com prazo. É um bom filtro para os passos 1 a 4. Sozinho, ele deixa de fora duas partes que costumam decidir o jogo: o que fazer diante do obstáculo e como voltar depois de falhar.

## Quando a meta vira cobrança

Se cada falha rende dias de culpa, ou se a meta alcançada nunca parece suficiente, o problema pode estar na régua. Escrevi sobre isso em [autocobrança excessiva e perfeccionismo](/artigos/autocobranca-e-perfeccionismo). E, se você sabe o que quer fazer e vive adiando, veja [como parar de procrastinar](/artigos/como-parar-de-procrastinar).

Definir objetivos e testar caminhos é parte do trabalho em TCC. Atendo adolescentes e adultos [no Eldorado, em Contagem](/psicologo-eldorado-contagem), e [online](/terapia-cognitivo-comportamental-online).

## Referências

- Dalton, A. N. e Spiller, S. A. (2012). [Too much of a good thing: the benefits of implementation intentions depend on the number of goals](https://doi.org/10.1086/664500). *Journal of Consumer Research*.
- Epton, T., Currie, S. e Armitage, C. J. (2017). [Unique effects of setting goals on behavior change](https://doi.org/10.1037/ccp0000260). *Journal of Consulting and Clinical Psychology*.
- Gollwitzer, P. M. e Sheeran, P. (2006). [Implementation intentions and goal achievement](https://doi.org/10.1016/S0065-2601%2806%2938002-1). *Advances in Experimental Social Psychology*.
- Harkin, B. e colegas (2016). [Does monitoring goal progress promote goal attainment?](https://doi.org/10.1037/bul0000025). *Psychological Bulletin*.
- Lally, P. e colegas (2010). [How are habits formed](https://doi.org/10.1002/ejsp.674). *European Journal of Social Psychology*.
- Norcross, J. C., Mrykalo, M. S. e Blagys, M. D. (2002). [Auld lang syne: success predictors, change processes, and self-reported outcomes of New Year's resolvers and nonresolvers](https://doi.org/10.1002/jclp.1151). *Journal of Clinical Psychology*.
- Oscarsson, M. e colegas (2020). [A large-scale experiment on New Year's resolutions](https://doi.org/10.1371/journal.pone.0234097). *PLoS One*.
- Wang, G., Wang, Y. e Gai, X. (2021). [Mental contrasting with implementation intentions](https://doi.org/10.3389/fpsyg.2021.565202). *Frontiers in Psychology*.
`,
  },
  {
    slug: "como-parar-de-procrastinar",
    title: "Como parar de procrastinar: 7 técnicas da TCC",
    description:
      "Procrastinar costuma ser fuga de um desconforto. Entenda o ciclo e veja sete técnicas da Terapia Cognitivo-Comportamental para conseguir começar.",
    date: "2026-12-29",
    readingMinutes: 5,
    tags: ["Procrastinação", "TCC"],
    related: ["como-definir-metas-e-cumprir", "autocobranca-e-perfeccionismo", "distorcoes-cognitivas"],
    content: `
Para parar de procrastinar, diminua a tarefa até ela caber em cinco minutos, marque dia, hora e lugar para esses cinco minutos e anote o que passa pela sua cabeça na hora em que dá vontade de adiar. Esse é o resumo. O resto do texto explica por que isso costuma render mais do que esperar a disposição chegar.

## O que é procrastinação

Procrastinar é adiar, por conta própria, algo que você pretendia fazer, mesmo esperando que o atraso piore as coisas. Remarcar uma tarefa porque surgiu outra mais urgente é planejamento, e descansar também não entra nessa conta.

Procrastinação não é um diagnóstico. Ela pode aparecer junto com ansiedade, depressão ou TDAH, e nesses casos vale olhar para o quadro inteiro.

## Por que a gente procrastina

Uma revisão que reuniu 691 correlações encontrou quatro fatores com ligação forte e constante com o adiamento: a tarefa ser desagradável, o prazo ou a recompensa estarem longe, a pessoa confiar pouco que vai dar conta e a impulsividade (Steel, 2007).

Outros pesquisadores descrevem a procrastinação como um jeito rápido de consertar o humor: a tarefa traz tédio, insegurança ou ansiedade, e adiar alivia na hora (Sirois e Pychyl, 2013). O alívio é real, e por isso o hábito se repete. Na Terapia Cognitivo-Comportamental (TCC), dá para desenhar o ciclo assim:

- **Situação:** abrir o relatório que vence na sexta.
- **Pensamento:** "não sei por onde começar, vai ficar ruim".
- **Emoção:** ansiedade.
- **Comportamento:** arrumar a mesa, responder mensagens, ver um vídeo.
- **Consequência:** alívio agora, culpa à noite e um dia a menos de prazo.

(Repare que a pessoa do exemplo trabalhou bastante. A mesa ficou ótima.)

## 7 técnicas para começar

### 1. Descubra do que você está fugindo

Complete a frase: "quando penso em fazer isso, sinto ___, porque imagino que ___". Tédio, medo de errar, raiva de ter de fazer e não saber como fazer pedem soluções diferentes. Quem não sabe fazer precisa de ajuda ou de informação, e uma agenda nova não resolve isso.

### 2. Diminua a tarefa

"Escrever a monografia" é um projeto de meses. A tarefa de hoje pode ser "abrir o arquivo e listar três tópicos da introdução". Se você não consegue dizer, no fim, se terminou ou não, ela ainda está grande ou vaga demais. O mesmo vale para planos maiores, e tratei disso em [como definir metas](/artigos/como-definir-metas-e-cumprir).

### 3. Combine cinco minutos

O desconforto costuma ser maior antes de começar. Faça um acordo: cinco minutos e, depois, você pode parar. Se quiser parar, pare mesmo, para o acordo continuar valendo amanhã.

Aproveite para fazer um pequeno experimento. Antes de começar, dê uma nota de 0 a 10 para o quanto vai ser ruim. Depois dos cinco minutos, dê a nota de como foi. Compare as duas durante uma semana.

### 4. Escreva um plano "se, então"

"Vou estudar mais" depende da memória e do humor. "Se for terça, às 19h, então sento na mesa da sala e abro o capítulo 2" já resolve quando, onde e o quê. Planos assim foram avaliados em 94 testes, com efeito de médio a grande sobre o cumprimento de metas (Gollwitzer e Sheeran, 2006).

### 5. Questione o pensamento que autoriza o adiamento

- "Funciono melhor sob pressão." Nas últimas cinco vezes, como ficou o resultado? E o sono?
- "Preciso estar com vontade." Quantas coisas você fez esta semana sem vontade nenhuma? (A louça conta.)
- "Se não for para fazer direito, nem começo." Como seria uma primeira versão aceitável, para corrigir depois?
- "Amanhã eu faço." O que vai estar diferente amanhã?

### 6. Deixe a distração mais longe do que a tarefa

Celular em outro cômodo, abas fechadas, material separado na véspera. Se a impulsividade pesa no adiamento, mexer no ambiente poupa você de vencer a mesma tentação vinte vezes por tarde.

### 7. Falhou? Volte sem o sermão

Se a tarefa já trazia ansiedade, uma bronca acrescenta vergonha, e adiar de novo fica mais tentador. Anote o que atrapalhou, ajuste o plano e recomece pelos próximos cinco minutos. Se a bronca é constante, leia também sobre [autocobrança excessiva](/artigos/autocobranca-e-perfeccionismo).

## Um exemplo para esta semana

- **Tarefa:** atualizar o currículo.
- **Do que estou fugindo:** de concluir que fiz pouco nos últimos anos.
- **Primeiro passo:** abrir o arquivo e corrigir telefone e endereço.
- **Se, então:** se for quarta, às 8h, com o café na mão, então abro o arquivo antes do e-mail.
- **Previsão:** 8 de 10 em desconforto. **Depois:** a nota que der, anotada.

## Procrastinar nos estudos e no trabalho

Nos **estudos**, o prazo costuma ser distante e a tarefa, vaga ("estudar biologia"). Transforme em algo que termina: dez questões, duas páginas de resumo, uma videoaula com anotações.

No **trabalho**, muita procrastinação esconde uma dúvida não feita. Se a mesma demanda trava você há dois dias, uma mensagem perguntando "é isso que você espera?" pode destravar mais do que outra técnica de produtividade.

## A terapia ajuda?

Os estudos são animadores e ainda poucos. Uma análise de 12 ensaios clínicos, com 718 pessoas, encontrou benefício pequeno das intervenções psicológicas em geral e moderado da TCC, mas com apenas três estudos de TCC (Rozental e colegas, 2018). Outra revisão, com 24 estudos, também encontrou redução maior com a TCC do que com outros tipos de intervenção (van Eerde e Klingsieck, 2018).

Vale procurar um psicólogo quando:

- os atrasos estão custando trabalho, dinheiro, estudos ou relacionamentos;
- adiar vem junto com ansiedade forte, desânimo que dura semanas ou insônia;
- a dificuldade com atenção, prazos e organização acompanha você desde a infância, o que pode indicar uma avaliação para [TDAH](/terapia-para-tdah-contagem);
- você já tentou várias técnicas e o padrão volta.

Atendo adolescentes e adultos com TCC [no Eldorado, em Contagem](/psicologo-eldorado-contagem), e [online](/terapia-cognitivo-comportamental-online). Se quiser entender a abordagem, comece por [o que é a TCC](/artigos/o-que-e-terapia-cognitivo-comportamental).

## Referências

- Gollwitzer, P. M. e Sheeran, P. (2006). [Implementation intentions and goal achievement](https://doi.org/10.1016/S0065-2601%2806%2938002-1). *Advances in Experimental Social Psychology*.
- Rozental, A. e colegas (2018). [Targeting procrastination using psychological treatments](https://doi.org/10.3389/fpsyg.2018.01588). *Frontiers in Psychology*.
- Sirois, F. e Pychyl, T. (2013). [Procrastination and the priority of short-term mood regulation](https://doi.org/10.1111/spc3.12011). *Social and Personality Psychology Compass*.
- Steel, P. (2007). [The nature of procrastination](https://doi.org/10.1037/0033-2909.133.1.65). *Psychological Bulletin*.
- van Eerde, W. e Klingsieck, K. B. (2018). [Overcoming procrastination?](https://doi.org/10.1016/j.edurev.2018.09.002). *Educational Research Review*.
`,
  },
  {
    slug: "tecnicas-de-regulacao-emocional",
    title: "8 técnicas de regulação emocional para o dia a dia",
    description:
      "O que é regulação emocional, como escolher a técnica certa para cada momento e oito formas de lidar com raiva, medo, tristeza e ansiedade.",
    date: "2026-12-29",
    readingMinutes: 5,
    tags: ["Regulação emocional", "TCC"],
    related: ["distorcoes-cognitivas", "como-parar-de-pensar-demais", "como-dizer-nao"],
    content: `
Regulação emocional é tudo o que fazemos para influenciar quais emoções sentimos, com que intensidade e como as expressamos. Contar até dez, ligar para uma amiga, dar uma volta no quarteirão e repensar o que aconteceu são exemplos. Algumas formas ajudam, outras aliviam agora e cobram depois.

Controlar emoções, no sentido de não sentir, está fora do pacote. O medo avisa de um risco, a raiva aponta um limite desrespeitado, a tristeza acompanha uma perda, a culpa pede reparo. Regular é diminuir o volume o bastante para ouvir o recado e escolher o que fazer com ele.

## Primeiro, veja a intensidade

A mesma técnica pode ser ótima em um momento e inútil em outro. Dê uma nota de 0 a 10 para a emoção:

- **De 7 a 10:** raciocinar está difícil. Comece pelo corpo e pela pausa (técnicas 2 e 3) e adie conversas e decisões importantes.
- **De 4 a 6:** dá para pensar. Nomeie, reavalie e olhe de fora (técnicas 1, 4 e 5).
- **De 1 a 3:** é a melhor hora para resolver o problema e se preparar para a próxima (técnica 7).

## 8 técnicas de regulação emocional

### 1. Dê nome ao que sente

"Estou mal" ajuda pouco. "Estou decepcionado, e com um pouco de vergonha" já indica um caminho. Em um estudo com neuroimagem, colocar em palavras a emoção vista em uma foto diminuiu a resposta da amígdala, região do cérebro ligada às reações emocionais (Lieberman e colegas, 2007). Use palavras específicas: frustração, ciúme, alívio, saudade, irritação.

### 2. Respire mais devagar

Inspire pelo nariz sem encher demais e solte o ar por mais tempo do que puxou, por dois ou três minutos. Uma análise de 12 ensaios clínicos, com 785 adultos, associou exercícios de respiração a menos estresse, com efeito de pequeno a médio (Fincham e colegas, 2023). Os próprios autores pedem cautela, porque a qualidade dos estudos varia. É um recurso de apoio, e não precisa resolver tudo sozinho.

### 3. Faça uma pausa com hora para voltar

Sair de cena por um tempo e se ocupar com outra coisa funciona no curto prazo. Em uma revisão de 306 comparações, a distração ajudou a mudar a emoção, enquanto ficar concentrado nela não ajudou (Webb e colegas, 2012).

O detalhe que separa pausa de fuga é a hora de voltar: "estou nervoso e quero falar disso direito, podemos retomar às oito?".

### 4. Reavalie a situação

É a técnica mais conhecida da Terapia Cognitivo-Comportamental (TCC). A emoção responde à interpretação que você fez, e a interpretação pode ser examinada:

- O que eu sei de fato e o que estou supondo?
- Que outra explicação caberia aqui?
- O que eu diria a alguém de quem gosto nessa situação?
- Isso vai ter que importância daqui a um mês?

Se você percebe sempre os mesmos exageros, a lista de [distorções cognitivas](/artigos/distorcoes-cognitivas) ajuda a reconhecer o padrão.

### 5. Olhe de fora

Na mesma revisão, mudar de perspectiva esteve entre as formas mais eficazes de reavaliar. Uma maneira prática é falar consigo usando o próprio nome: "Marina, o que você precisa agora?". Em uma série de sete estudos, essa pequena distância ajudou pessoas a lidar melhor com situações como falar em público (Kross e colegas, 2014). Pode ser em silêncio, principalmente no ônibus.

### 6. Experimente a ação oposta

Cada emoção empurra para um comportamento: o medo manda fugir, a raiva manda atacar, a tristeza manda ficar na cama, a vergonha manda se esconder. Na Terapia Comportamental Dialética, uma abordagem da família da TCC, a ação oposta é usada quando seguir esse impulso piora a situação ou quando a emoção não combina com os fatos:

- **Medo** de uma situação segura: aproximar-se aos poucos.
- **Raiva** na conversa: falar mais baixo e mais devagar, ou sair de perto com gentileza.
- **Tristeza** que isola: fazer uma atividade curta, mesmo sem vontade.
- **Vergonha** sem ter feito nada errado: contar a alguém de confiança.

Se o perigo é real, obedeça ao medo. A técnica vale para o alarme falso.

### 7. Resolva o que tem solução

Às vezes a emoção está certa e o que precisa mudar é a situação. Defina o problema em uma frase, liste três saídas (inclusive a ruim), escolha uma, teste por alguns dias e avalie. Se o problema envolve aceitar tudo o que pedem, veja [como dizer não](/artigos/como-dizer-nao).

### 8. Deixe passar o que sobrou

Algumas emoções não pedem conserto. Perder alguém dói, e dói por um tempo. Você pode notar "isto é saudade, está no peito, nota 6" e seguir com o que estava fazendo, sem brigar com ela. Emoções costumam subir, chegar a um pico e diminuir quando não são alimentadas.

## O que costuma piorar

Uma análise de 114 estudos comparou estratégias usadas no dia a dia por pessoas com e sem sofrimento psicológico. Ruminar, ou seja, girar em torno do problema sem sair do lugar, teve a ligação mais forte com sintomas. Evitar e tentar suprimir também apareceram associados a mais sintomas (Aldao e colegas, 2010).

- **Ruminar:** repassar a discussão pela vigésima vez. Veja [como parar de pensar demais](/artigos/como-parar-de-pensar-demais).
- **Evitar sempre:** o alívio é imediato e o medo cresce.
- **Fingir que não sente:** na revisão de Webb, tentar não sentir a emoção não funcionou.

## Monte seu plano com a cabeça fria

Escreva no celular, hoje, três linhas:

- **Meu sinal de que está subindo:** (mandíbula travada, voz alta, vontade de sumir)
- **O que faço quando passa de 7:** (sair para beber água, respirar três minutos)
- **Quem eu posso chamar:** (uma pessoa que escuta sem dar sermão)

Na hora da emoção forte é difícil inventar. Fica mais fácil só abrir e seguir.

## Quando procurar um psicólogo

Procure ajuda se as emoções atrapalham o trabalho, os estudos ou as relações com frequência, se você evita cada vez mais situações, se usa álcool ou outras substâncias para aguentar ou se as explosões trazem arrependimento. Na terapia, essas técnicas são escolhidas e treinadas para o seu caso. Veja [como funciona a terapia para desenvolvimento emocional](/terapia-para-desenvolvimento-emocional-contagem).

Atendo adolescentes e adultos [no Eldorado, em Contagem](/psicologo-eldorado-contagem), e [online](/terapia-cognitivo-comportamental-online).

## Referências

- Aldao, A., Nolen-Hoeksema, S. e Schweizer, S. (2010). [Emotion-regulation strategies across psychopathology](https://doi.org/10.1016/j.cpr.2009.11.004). *Clinical Psychology Review*.
- Fincham, G. W. e colegas (2023). [Effect of breathwork on stress and mental health](https://doi.org/10.1038/s41598-022-27247-y). *Scientific Reports*.
- Gross, J. J. (2015). [Emotion regulation: current status and future prospects](https://doi.org/10.1080/1047840X.2014.940781). *Psychological Inquiry*.
- Kross, E. e colegas (2014). [Self-talk as a regulatory mechanism](https://doi.org/10.1037/a0035173). *Journal of Personality and Social Psychology*.
- Lieberman, M. D. e colegas (2007). [Putting feelings into words](https://doi.org/10.1111/j.1467-9280.2007.01916.x). *Psychological Science*.
- Linehan, M. M. (2018). *Treinamento de habilidades em DBT: manual de terapia comportamental dialética para o terapeuta*. 2ª edição. Artmed.
- Webb, T. L., Miles, E. e Sheeran, P. (2012). [Dealing with feeling](https://doi.org/10.1037/a0027600). *Psychological Bulletin*.
`,
  },
  {
    slug: "como-parar-de-pensar-demais",
    title: "Como parar de pensar demais: 6 estratégias da TCC",
    description:
      "Mandar a mente parar costuma dar errado. Veja como lidar com preocupação e ruminação usando seis estratégias da Terapia Cognitivo-Comportamental.",
    date: "2026-12-29",
    readingMinutes: 4,
    tags: ["Ansiedade", "Preocupação"],
    related: ["insonia-o-que-fazer", "ansiedade-quando-procurar-psicologo", "tecnicas-de-regulacao-emocional"],
    content: `
Para parar de pensar demais, o caminho mais curto passa por três perguntas: isso tem solução? Dá para fazer algo hoje? Se não dá, a que horas eu volto a esse assunto? Tentar expulsar o pensamento costuma ter o efeito contrário, e a pesquisa sobre isso começou com um urso.

## Por que mandar parar não funciona

Em 1987, pesquisadores pediram a um grupo que não pensasse em um urso branco por cinco minutos e tocasse um sino toda vez que ele aparecesse. O sino tocou bastante. Depois, liberados para pensar no urso, esses participantes pensaram nele mais do que quem tinha recebido permissão desde o começo (Wegner e colegas, 1987).

Com a preocupação acontece algo parecido. "Para de pensar nisso" exige conferir se você parou, e conferir é pensar nisso.

## Preocupação e ruminação

As duas são pensamentos repetidos, difíceis de largar, e mudam de direção:

- **Preocupação** olha para a frente: "e se eu perder o emprego?", "e se o exame der alguma coisa?".
- **Ruminação** olha para trás ou para dentro: "por que eu falei aquilo?", "por que eu sou assim?".

Pensar bastante em um problema nem sempre é ruim. Uma revisão da área mostrou que o pensamento repetido pode ajudar a planejar e a se recuperar de situações difíceis. Um dos fatores que pesam é o modo de pensar: o concreto ("qual é o próximo passo?") tende a ajudar mais do que o abstrato ("por que isso sempre acontece comigo?") (Watkins, 2008).

Um critério prático: depois de dez minutos, você tem uma decisão, um plano ou uma informação nova? Se só tem mais angústia, o pensamento está girando no mesmo lugar.

## 6 estratégias para pensar menos em círculos

### 1. Separe o que tem solução

Escreva a preocupação em uma frase e pergunte se existe algo que você possa fazer.

- **Tem solução e é para hoje:** faça, ou marque o horário.
- **Tem solução, mas não agora:** anote quando vai cuidar disso.
- **Não tem solução ou é hipotética** ("e se um dia..."): vá para a estratégia 2.

### 2. Marque a hora da preocupação

Escolha um horário e um lugar fixos, por até 30 minutos, longe da hora de dormir. Quando a preocupação aparecer fora de hora, anote uma palavra e adie: "às 18h30 eu penso nisso". No horário marcado, abra a lista e pense de propósito. Se o assunto perdeu a graça até lá, risque.

A técnica existe desde os anos 1980 (Borkovec e colegas, 1983). Em um estudo inicial com 53 pessoas muito preocupadas, duas semanas dessa prática reduziram preocupação, ansiedade e insônia mais do que a condição de comparação (McGowan e Behar, 2013).

### 3. Troque o "por que" pelo "como"

"Por que eu travei na reunião?" abre um inquérito sem prazo. "Como eu posso começar a minha fala na próxima?" termina em uma frase escrita no caderno. Quando notar um "por que" repetido, reescreva a pergunta com "como", "o quê" ou "quando".

### 4. Tire da cabeça e ponha no papel

A mente repete o que tem medo de esquecer. Em um laboratório do sono, 57 jovens adultos escreveram por cinco minutos antes de dormir. Quem listou as tarefas dos dias seguintes pegou no sono mais rápido do que quem listou o que já tinha feito, e listas mais específicas ajudaram mais (Scullin e colegas, 2018).

### 5. Volte para o que está na sua frente

O pensamento pode continuar ali, como um rádio ligado em outro cômodo, enquanto você retoma a atividade. Ajuda escolher algo que peça atenção: cozinhar, conversar, caminhar reparando na rua, montar alguma coisa. (Lavar louça em silêncio deixa espaço demais. Com música, melhora.)

### 6. Teste a previsão

Anote o que você acha que vai acontecer e a data em que dará para conferir. "Acho que ela vai ficar uma semana sem falar comigo. Conferir no domingo." Depois compare. Ao fim de um mês, você tem dados sobre o quanto as suas previsões acertam, e isso costuma convencer mais do que ouvir "relaxa".

## Pensar demais na hora de dormir

À noite não há reunião nem trânsito, e as preocupações encontram a pista livre. Antes de deitar, ainda fora do quarto, faça a lista de tarefas da estratégia 4. Se a cabeça disparar na cama, levante, vá para outro cômodo com luz baixa e volte quando o sono chegar. Expliquei o passo a passo em [insônia: o que fazer](/artigos/insonia-o-que-fazer).

## E quando o pensamento é sobre uma pessoa?

Depois de um término ou de uma briga, o pensamento vem com um kit de comportamentos: reler conversas, olhar o perfil, pedir a opinião de mais um amigo. Cada conferida renova o assunto. Comece por aí, porque o comportamento é mais fácil de mudar do que o pensamento: arquive a conversa, silencie o perfil e combine consigo um horário para sentir falta sem o celular na mão.

## Quando procurar um psicólogo

- a preocupação ocupa a maior parte dos dias, há meses, e é difícil de controlar;
- ela vem com tensão, cansaço, irritação ou sono ruim;
- a ruminação acompanha tristeza ou perda de interesse há duas semanas ou mais;
- os pensamentos são indesejados, assustam e levam você a repetir rituais ou verificações, o que pede uma avaliação para [TOC](/terapia-para-toc-contagem).

A TCC tem tratamentos específicos para cada um desses quadros. Conheça a [terapia para ansiedade em Contagem](/terapia-para-ansiedade-contagem) ou o atendimento [online](/terapia-cognitivo-comportamental-online).

## Referências

- Borkovec, T. D. e colegas (1983). [Stimulus control applications to the treatment of worry](https://doi.org/10.1016/0005-7967%2883%2990206-1). *Behaviour Research and Therapy*.
- McGowan, S. K. e Behar, E. (2013). [A preliminary investigation of stimulus control training for worry](https://doi.org/10.1177/0145445512455661). *Behavior Modification*.
- Scullin, M. K. e colegas (2018). [The effects of bedtime writing on difficulty falling asleep](https://doi.org/10.1037/xge0000374). *Journal of Experimental Psychology: General*.
- Watkins, E. R. (2008). [Constructive and unconstructive repetitive thought](https://doi.org/10.1037/0033-2909.134.2.163). *Psychological Bulletin*.
- Wegner, D. M. e colegas (1987). [Paradoxical effects of thought suppression](https://doi.org/10.1037/0022-3514.53.1.5). *Journal of Personality and Social Psychology*.
`,
  },
  {
    slug: "distorcoes-cognitivas",
    title: "Distorções cognitivas: lista com 12 exemplos e respostas",
    description:
      "Tudo ou nada, catastrofização, leitura mental: conheça 12 distorções cognitivas com exemplos do dia a dia e respostas alternativas para cada uma.",
    date: "2026-12-29",
    readingMinutes: 5,
    tags: ["TCC", "Pensamentos"],
    related: ["tecnicas-de-regulacao-emocional", "como-parar-de-pensar-demais", "o-que-e-terapia-cognitivo-comportamental"],
    content: `
Distorções cognitivas são erros de interpretação que o pensamento comete com frequência e sem avisar, como concluir que vai dar tudo errado ou ter certeza do que o outro está pensando. O psiquiatra Aaron Beck as descreveu em 1963, estudando pessoas com depressão, e elas viraram uma das bases da Terapia Cognitivo-Comportamental (TCC).

Todo mundo distorce. Isso merece atenção quando acontece muito, sempre na mesma direção, e muda o que você sente e faz.

Abaixo estão 12 distorções comuns. Os nomes e a quantidade variam de autor para autor, e um mesmo pensamento pode caber em mais de uma.

## Lista de distorções cognitivas

### 1. Tudo ou nada

Ver a situação em dois extremos, sem meio-termo.

- **Exemplo:** "Comi um doce, estraguei a semana inteira."
- **Resposta alternativa:** "Foi um doce em sete dias. O resto da semana continua valendo."

### 2. Catastrofização

Pular para o pior cenário e tratá-lo como o mais provável.

- **Exemplo:** "Meu chefe quer conversar. Vou ser demitido."
- **Resposta alternativa:** "Ele já me chamou outras vezes, por vários motivos. Vou saber às 15h."

### 3. Leitura mental

Ter certeza do que o outro pensa sem ter perguntado.

- **Exemplo:** "Ela visualizou e não respondeu, está com raiva de mim."
- **Resposta alternativa:** "Eu não sei o motivo. Eu também visualizo e esqueço de responder."

### 4. Adivinhação do futuro

Prever o resultado como se ele já tivesse acontecido.

- **Exemplo:** "Nem vou me inscrever, não vou passar mesmo."
- **Resposta alternativa:** "A chance é menor do que eu gostaria. Sem inscrição, ela é zero."

### 5. Filtro mental

Olhar só para um detalhe negativo e deixar o resto de fora.

- **Exemplo:** nove pessoas elogiaram a apresentação, uma criticou o slide 4, e você passa a noite no slide 4.
- **Resposta alternativa:** "A crítica do slide faz sentido e eu vou corrigir. O retorno geral foi bom."

### 6. Desqualificar o positivo

Reconhecer algo bom e arrumar um jeito de não contar.

- **Exemplo:** "Só me elogiaram por educação."
- **Resposta alternativa:** "Pode ter um pouco de educação. Também pode ser que tenham gostado."

### 7. Generalização

Transformar um episódio em regra, com ajuda das palavras "sempre" e "nunca".

- **Exemplo:** "Nada dá certo para mim."
- **Resposta alternativa:** "Isto não deu certo. Que coisas funcionaram neste mês, mesmo pequenas?"

### 8. Rotulação

Trocar a descrição do que aconteceu por um carimbo na pessoa.

- **Exemplo:** "Esqueci a reunião. Sou um irresponsável."
- **Resposta alternativa:** "Esqueci uma reunião. Vou pedir desculpas e colocar um alarme."

### 9. Raciocínio emocional

Usar o que se sente como prova do que é verdade.

- **Exemplo:** "Estou com medo de avião, então deve ser perigoso."
- **Resposta alternativa:** "O medo é real. O tamanho do risco eu confiro com dados."

### 10. Afirmações com "deveria"

Viver sob regras rígidas, para si e para os outros.

- **Exemplo:** "Eu deveria dar conta de tudo sem me cansar."
- **Resposta alternativa:** "Eu gostaria de dar conta. O que é possível nesta semana?"

### 11. Personalização

Assumir a responsabilidade por algo que tem várias causas.

- **Exemplo:** "O jantar ficou sem graça por minha culpa."
- **Resposta alternativa:** "Eu estava quieto, e também era segunda-feira, e metade da mesa estava gripada."

### 12. Comparação injusta

Medir a sua vida inteira pelo melhor momento de outra pessoa.

- **Exemplo:** "Na minha idade, ela já tinha casa própria."
- **Resposta alternativa:** "Eu estou vendo um pedaço da história dela. O que é importante para mim agora?"

## Como questionar um pensamento, passo a passo

Na TCC, usamos um registro de pensamentos. Você pode começar com uma folha:

- **Situação:** onde eu estava e o que aconteceu, em uma linha, sem opinião.
- **Emoção:** o que senti, de 0 a 100.
- **Pensamento:** a frase que passou pela cabeça, do jeito que veio.
- **A favor e contra:** que fatos apoiam esse pensamento? Que fatos não combinam com ele?
- **Resposta alternativa:** uma frase que leve em conta os dois lados.
- **Emoção de novo:** qual a nota agora?

Se a nota caiu de 80 para 55, funcionou. A meta é enxergar melhor, e zerar a emoção não faz parte do exercício.

## Resposta alternativa é pensamento positivo?

São coisas diferentes. Trocar "vou ser demitido" por "vai dar tudo certo!" é sair de uma previsão sem provas para outra. A boa resposta alternativa é aquela em que você acredita pelo menos um pouco. Se ela parece frase de caneca, reescreva.

Também pode acontecer de o pensamento estar certo. Se as contas não fecham mesmo, o próximo passo é resolver o problema, e a técnica para isso está no texto sobre [regulação emocional](/artigos/tecnicas-de-regulacao-emocional).

Um cuidado: esta lista serve para examinar os próprios pensamentos. Usá-la para corrigir os outros no meio de uma discussão ("isso é leitura mental, amor") tem resultados previsíveis.

## Isso funciona?

A TCC como um todo é bastante estudada para ansiedade e depressão. Sobre esta técnica em particular, chamada de reestruturação cognitiva, uma análise de quatro estudos com 353 pacientes encontrou associação entre o seu uso nas sessões e melhores resultados na terapia (Ezawa e Hollon, 2023). São poucos estudos, e os autores pedem mais pesquisa.

## Quando procurar um psicólogo

Identificar distorções em casa ajuda no dia a dia. Procure acompanhamento se os mesmos pensamentos voltam com força, se eles fazem você evitar pessoas e lugares ou se vêm com ansiedade ou tristeza que duram semanas. Na terapia, dá para ir além do pensamento do momento e chegar às regras e crenças que o produzem.

Entenda melhor [como funciona a TCC](/artigos/o-que-e-terapia-cognitivo-comportamental). Atendo adolescentes e adultos [no Eldorado, em Contagem](/psicologo-eldorado-contagem), e [online](/terapia-cognitivo-comportamental-online).

## Referências

- Beck, A. T. (1963). [Thinking and depression: idiosyncratic content and cognitive distortions](https://doi.org/10.1001/archpsyc.1963.01720160014002). *Archives of General Psychiatry*.
- Beck, J. S. (2022). *Terapia cognitivo-comportamental: teoria e prática*. 3ª edição. Artmed.
- Ezawa, I. D. e Hollon, S. D. (2023). [Cognitive restructuring and psychotherapy outcome](https://doi.org/10.1037/pst0000474). *Psychotherapy*.
`,
  },
  {
    slug: "como-dizer-nao",
    title: "Como dizer não de forma educada e lidar com a culpa",
    description:
      "Por que é tão difícil recusar, o que a pesquisa mostra sobre a reação dos outros e um passo a passo com frases prontas para dizer não com educação.",
    date: "2026-12-29",
    readingMinutes: 4,
    tags: ["Assertividade", "Relacionamentos"],
    related: ["autocobranca-e-perfeccionismo", "tecnicas-de-regulacao-emocional", "burnout-sinais-de-esgotamento"],
    content: `
Para dizer não com educação, use uma frase curta, coloque a recusa logo no começo e dê no máximo um motivo: "Obrigado pelo convite, mas desta vez eu não vou". Quanto mais longa a explicação, mais espaço ela abre para negociação.

A frase é a parte fácil. O difícil costuma ser o que acontece na cabeça antes e depois dela, e é aí que a Terapia Cognitivo-Comportamental (TCC) ajuda.

## Por que é tão difícil dizer não

Antes de responder, muita gente já ouviu a própria previsão: "vai ficar chateado", "vão me achar egoísta", "nunca mais me chamam". Dizer sim acaba com esse desconforto na hora. A conta chega depois, em forma de cansaço, irritação e uma agenda que não é sua.

Essas previsões costumam ser exageradas. Em uma série de estudos sobre convites, quem recusava achava que o outro ficaria mais bravo, e menos disposto a convidar de novo, do que ele de fato ficava (Givi e Kirk, 2024). Do outro lado, quem pede um favor tende a não perceber o quanto é constrangedor recusar (Bohns, 2016). Ou seja: a pessoa pode estar pedindo só para ver se dá, sem imaginar que você perdeu o sono por isso.

## Passivo, agressivo e assertivo

Um colega pede, às 17h50, que você termine a planilha dele.

- **Passivo:** "Tá, deixa comigo..." (e você sai às 20h).
- **Agressivo:** "Você acha que eu não tenho vida?"
- **Assertivo:** "Hoje eu não consigo, saio às 18h. Amanhã, às 9h, posso te mostrar como eu faço."

Ser assertivo é defender o que você precisa respeitando o outro. É uma habilidade, e habilidade se treina.

## Como dizer não em 5 passos

### 1. Ganhe tempo

Se o sim sai no automático, a primeira frase a treinar é esta: "Deixa eu ver minha agenda e te respondo até amanhã". Depois responda mesmo, dentro do prazo.

### 2. Consulte você

Pergunte-se: eu quero? Eu posso? Do que eu vou abrir mão se aceitar? Um sim custa horas que já estavam em algum lugar.

### 3. Diga o não cedo e com clareza

"Vai ser difícil", "vou tentar" e "qualquer coisa eu te aviso" são ouvidos como sim por quem está precisando. Prefira "não vou conseguir", "não posso assumir isso" ou "prefiro não".

### 4. Dê um motivo, ou nenhum

Um motivo verdadeiro e curto basta. Desculpa inventada exige manutenção, e alguém sempre vê a sua foto no churrasco.

### 5. Ofereça alternativa só se ela for real

"Neste sábado não, mas no outro eu ajudo" é ótimo quando é verdade. Se for só para aliviar o clima, você marcou outro problema.

## Frases para copiar

- **Convite:** "Que bom que você lembrou de mim. Desta vez eu não vou, mas aproveitem."
- **Hora extra:** "Hoje eu não consigo ficar. O que é prioridade para amanhã cedo?"
- **Mais uma tarefa:** "Consigo pegar esta se a gente adiar a outra. Qual vem primeiro?"
- **Dinheiro emprestado:** "Eu não empresto dinheiro para pessoas próximas. Posso ajudar a pensar em outras saídas."
- **Família:** "Sei que é importante para você. Neste domingo eu vou ficar em casa."
- **Mensagem fora de hora:** "Vi sua mensagem. Respondo amanhã, no horário de trabalho."
- **Se insistirem:** repita a mesma frase, com o mesmo tom. "Entendo. Mesmo assim, não vou conseguir."

## E a culpa depois?

Ela pode aparecer, principalmente nas primeiras vezes. Antes de mandar a mensagem voltando atrás, faça duas perguntas:

- **Eu fiz algo errado ou só desagradei alguém?** São situações diferentes, e só a primeira pede reparo.
- **O que eu diria a uma amiga que recusou a mesma coisa?**

Depois espere. A culpa sem motivo costuma diminuir se você não a alimenta com vinte justificativas. E confira a previsão: o que você achou que ia acontecer aconteceu?

## Treine em escada

Ninguém precisa começar pelo chefe. Liste situações, dê uma nota de 0 a 10 para o desconforto de cada uma e comece pelas mais baixas:

- **2:** recusar a sacola ou o cartão da loja.
- **4:** dizer ao garçom que o prato veio errado.
- **5:** recusar um convite de um colega.
- **7:** pedir a um amigo que devolva o dinheiro.
- **9:** dizer ao seu pai que não vai no Natal.

Repita cada degrau até a nota cair e só então suba. Essa exposição gradual é uma das ferramentas da TCC.

## Quando o não pode trazer risco

Este texto fala de situações comuns, com gente que pode se chatear e superar. Se a outra pessoa ameaça, controla ou agride você, a prioridade é a sua segurança, e enfrentar sozinho pode piorar a situação. Procure alguém de confiança e a rede de proteção: no caso de violência contra a mulher, o **Ligue 180** é gratuito e funciona 24 horas. Em emergência, ligue **190**.

## Quando procurar um psicólogo

O treino de assertividade é estudado há décadas, e a falta de assertividade tem ligação com ansiedade, depressão, autoestima e satisfação nos relacionamentos. Uma revisão recente o chama de tratamento "esquecido", porque a pesquisa diminuiu mesmo com bons resultados (Speed e colegas, 2018). Vale procurar ajuda se a dificuldade de recusar está levando ao [esgotamento](/artigos/burnout-sinais-de-esgotamento), se as relações se sustentam no quanto você cede ou se o medo de desagradar aparece em quase tudo.

Atendo adolescentes e adultos com TCC [no Eldorado, em Contagem](/psicologo-eldorado-contagem), e [online](/terapia-cognitivo-comportamental-online).

## Referências

- Bohns, V. K. (2016). [(Mis)Understanding our influence over others](https://doi.org/10.1177/0963721415628011). *Current Directions in Psychological Science*.
- Givi, J. e Kirk, C. P. (2024). [Saying no: the negative ramifications from invitation declines are less severe than we think](https://doi.org/10.1037/pspi0000443). *Journal of Personality and Social Psychology*.
- Speed, B. C., Goldstein, B. L. e Goldfried, M. R. (2018). [Assertiveness training: a forgotten evidence-based treatment](https://doi.org/10.1111/cpsp.12216). *Clinical Psychology: Science and Practice*.
`,
  },
  {
    slug: "autocobranca-e-perfeccionismo",
    title: "Autocobrança excessiva: como aliviar o perfeccionismo",
    description:
      "Nada parece bom o bastante? Entenda a diferença entre exigência e autocobrança excessiva e veja seis exercícios da TCC para aliviar o perfeccionismo.",
    date: "2026-12-29",
    readingMinutes: 4,
    tags: ["Autocobrança", "Perfeccionismo"],
    related: ["distorcoes-cognitivas", "como-parar-de-procrastinar", "burnout-sinais-de-esgotamento"],
    content: `
Autocobrança excessiva é quando o seu valor como pessoa passa a depender do seu desempenho, e o desempenho nunca basta. Quem vive assim costuma render bem aos olhos dos outros e se sentir devendo por dentro.

Querer fazer bem feito é ótimo. A diferença aparece em dois momentos: no que você faz consigo quando erra e no que você faz consigo quando acerta.

## Exigência ou autocobrança excessiva?

- **Quando erra:** a pessoa exigente fica frustrada e corrige. Na autocobrança excessiva, o erro vira prova: "sou incompetente".
- **Quando acerta:** a pessoa exigente comemora, nem que seja com um café. Na autocobrança excessiva, a meta é rebaixada na hora ("era fácil") e a próxima sobe.
- **Quando descansa:** uma descansa. A outra faz uma lista mental do que deveria estar fazendo.

Esse funcionamento foi descrito por pesquisadores britânicos como perfeccionismo clínico: a autoavaliação depende demais de alcançar padrões rígidos, mesmo quando isso traz prejuízo, e os padrões atingidos são reavaliados como pouco exigentes (Shafran, Cooper e Fairburn, 2002). Por essa conta, não existe jeito de ganhar.

## Perfeccionismo é doença?

Não é um diagnóstico. É um padrão que pode aparecer junto com ansiedade, depressão e transtornos alimentares, e pode manter esses problemas funcionando. Ele também parece estar mais comum: uma análise com mais de 41 mil universitários dos Estados Unidos, do Canadá e do Reino Unido encontrou aumento entre 1989 e 2016 (Curran e Hill, 2019).

## Sinais de que a régua está alta demais

- revisar o mesmo e-mail cinco vezes antes de enviar;
- adiar o começo porque ainda não dá para fazer direito;
- ter dificuldade para delegar, ou refazer o que delegou;
- lembrar de um erro de anos atrás com o corpo inteiro;
- sentir culpa ao descansar;
- receber um elogio e procurar o "mas".

O segundo item surpreende muita gente. Perfeccionismo e adiamento andam juntos com frequência, e escrevi sobre isso em [como parar de procrastinar](/artigos/como-parar-de-procrastinar).

## 6 exercícios da TCC para aliviar a autocobrança

### 1. Escreva a regra

Por trás da cobrança costuma haver uma regra que ninguém leu em voz alta. Complete: "se eu não ___, então ___". Por exemplo: "se eu não responder na hora, vão achar que não sou profissional". Escrita, ela pode ser discutida. Quem criou essa regra? Você a aplicaria a um colega? O que ela já custou?

### 2. Troque o "sim ou não" por uma escala

O perfeccionismo trabalha com duas notas, 0 e 10. Pegue algo que você considerou um fracasso e coloque em uma escala de 0 a 100. O que seria um zero de verdade? E um 40? Onde a sua situação fica? É um jeito de responder ao pensamento de tudo ou nada, uma das [distorções cognitivas](/artigos/distorcoes-cognitivas) mais comuns.

### 3. Faça um experimento com o "bom o bastante"

Escolha uma tarefa de baixo risco e entregue abaixo do seu padrão, de propósito: um e-mail com uma releitura só, uma visita com a casa sem faxina. Antes, anote o que você acha que vai acontecer. Depois, anote o que aconteceu. Compare no fim da semana.

(Não comece pelo imposto de renda.)

### 4. Defina o fim antes de começar

"Reviso duas vezes e envio às 16h." Sem critério de parada, a tarefa termina quando você se exaure, e o cansaço é um péssimo revisor.

### 5. Fale consigo como falaria com um colega

A objeção costuma vir rápido: "mas aí eu vou me acomodar". A pesquisa aponta outra direção. Em um dos experimentos de Breines e Chen (2012), pessoas que tinham ido mal em uma prova difícil e foram orientadas a se tratar com compreensão estudaram **mais** tempo para a prova seguinte do que as dos grupos de comparação. Uma revisão de ensaios clínicos também encontrou benefícios de intervenções de autocompaixão (Ferrari e colegas, 2019).

Na prática: escreva o que você diria a um colega que cometeu o mesmo erro. Leia em voz alta, trocando o nome dele pelo seu. É estranho nas primeiras vezes.

### 6. Aumente a pizza

Desenhe um círculo e divida em fatias o que hoje define o seu valor. Se "trabalho" ou "notas" ocupa quase tudo, um dia ruim ali derruba o resto. Que fatias estão pequenas ou sumiram: amizade, corpo, fé, música, bairro, descanso? Escolha uma e marque algo para esta semana.

## O que esperar da terapia

A TCC para perfeccionismo tem resultados animadores. Uma análise de 15 ensaios clínicos, com 912 participantes, encontrou redução de média a grande no perfeccionismo, e também melhora em sintomas de depressão e ansiedade (Galloway e colegas, 2022). Os autores lembram que ainda são poucos estudos e que quase não há comparação com outras terapias.

A sua ambição pode ficar. O trabalho é escolher onde vale a pena caprichar e parar de pagar o preço máximo por tudo.

## Quando procurar um psicólogo

- o descanso virou fonte de culpa e o cansaço não passa, o que pode ser sinal de [burnout](/artigos/burnout-sinais-de-esgotamento);
- você evita oportunidades por medo de não ser excelente;
- a cobrança se estende ao peso, à comida ou ao corpo, situação que pede avaliação com mais rapidez;
- a relação com filhos, parceiro ou equipe sofre com o seu padrão.

Veja [como funciona a terapia para autoestima](/terapia-para-autoestima-contagem). Atendo adolescentes e adultos [no Eldorado, em Contagem](/psicologo-eldorado-contagem), e [online](/terapia-cognitivo-comportamental-online).

## Referências

- Breines, J. G. e Chen, S. (2012). [Self-compassion increases self-improvement motivation](https://doi.org/10.1177/0146167212445599). *Personality and Social Psychology Bulletin*.
- Curran, T. e Hill, A. P. (2019). [Perfectionism is increasing over time](https://doi.org/10.1037/bul0000138). *Psychological Bulletin*.
- Ferrari, M. e colegas (2019). [Self-compassion interventions and psychosocial outcomes](https://doi.org/10.1007/s12671-019-01134-6). *Mindfulness*.
- Galloway, R. e colegas (2022). [The efficacy of randomised controlled trials of cognitive behaviour therapy for perfectionism](https://doi.org/10.1080/16506073.2021.1952302). *Cognitive Behaviour Therapy*.
- Shafran, R., Cooper, Z. e Fairburn, C. G. (2002). [Clinical perfectionism: a cognitive-behavioural analysis](https://doi.org/10.1016/S0005-7967%2801%2900059-6). *Behaviour Research and Therapy*.
`,
  },
  {
    slug: "insonia-o-que-fazer",
    title: "Insônia: o que fazer quando você não consegue dormir",
    description:
      "O que fazer nesta noite, o que evitar amanhã, quando a insônia vira crônica e como funciona a TCC para insônia, tratamento de primeira escolha.",
    date: "2026-12-29",
    readingMinutes: 4,
    tags: ["Sono", "Insônia"],
    related: ["como-parar-de-pensar-demais", "ansiedade-quando-procurar-psicologo", "burnout-sinais-de-esgotamento"],
    content: `
Se você está na cama há uns 20 minutos sem dormir e já começou a se irritar, levante. Vá para outro cômodo, com luz baixa, faça algo calmo e volte só quando o sono aparecer. Parece errado, porque a vontade é ficar tentando, e é justamente a recomendação de uma das técnicas mais estudadas para insônia.

## O que fazer agora, nesta noite

- **Vire o relógio.** Calcular quantas horas restam só acrescenta matemática ao problema.
- **Saia da cama** se o sono não vem. Leia algo leve, dobre roupa, ouça música baixa.
- **Evite celular, trabalho e discussões.** O que prende a atenção acorda.
- **Se o motivo é uma preocupação,** anote em uma frase e escreva quando vai cuidar dela.
- **Volte quando sentir sono** (olho pesando, cabeça caindo) e repita se precisar.

Você pode levantar mais de uma vez. Nas primeiras noites isso é comum.

## O que fazer no dia seguinte

- **Levante no horário de sempre,** mesmo tendo dormido mal.
- **Evite cochilo longo** e não vá para a cama muito mais cedo "para compensar". Isso tira sono da próxima noite.
- **Pegue luz natural** pela manhã e mantenha as atividades possíveis.
- **Não dirija com sono.** Se estiver muito sonolento, peça carona ou adie.

Uma noite ruim é desagradável e costuma ser compensada pelo próprio corpo nas noites seguintes.

## Quando a insônia vira crônica

A diretriz da Associação Brasileira do Sono considera insônia crônica a dificuldade para pegar no sono, para continuar dormindo ou o despertar antes da hora, **pelo menos três vezes por semana, por três meses ou mais**, com prejuízo durante o dia: cansaço, irritação, dificuldade de concentração (Drager e colegas, 2023).

## Por que a insônia continua depois que o motivo passou

Muitas vezes ela começa com um motivo claro: prova, demissão, bebê, luto. O motivo passa e ela fica, sustentada pelo que fizemos para compensar:

- passar mais tempo na cama, para "aproveitar" qualquer sono;
- cochilar no sofá às 20h;
- trabalhar, comer e assistir a séries na cama;
- vigiar o relógio e o próprio cansaço o dia inteiro.

Com as semanas, a cama deixa de ser sinal de sono e vira sinal de alerta. Por isso tanta gente cochila na sala e desperta assim que deita.

## O que é a TCC para insônia

A Terapia Cognitivo-Comportamental para insônia, conhecida pela sigla TCC-I, é um tratamento estruturado, feito em geral em 4 a 8 sessões. Diretrizes do Brasil, da Europa e dos Estados Unidos a indicam como **primeira escolha para insônia crônica em adultos**, antes dos remédios (Drager e colegas, 2023; Riemann e colegas, 2023; Qaseem e colegas, 2016). É um dos tratamentos que ofereço, presencialmente e online.

As partes principais são:

- **Controle de estímulos:** devolver à cama a função de dormir. É a técnica do começo deste texto: ir para a cama só com sono, levantar se ele não vem e acordar sempre no mesmo horário.
- **Restrição do tempo na cama:** ajustar o tempo na cama ao tempo de sono real e aumentar aos poucos. Dá mais sono durante o dia no começo e **deve ser feita com acompanhamento**. Pode ser contraindicada, por exemplo, para quem tem epilepsia, transtorno bipolar ou risco alto de quedas.
- **Trabalho com os pensamentos:** examinar ideias que aumentam a pressão para dormir.
- **Orientações sobre hábitos de sono,** como complemento.

Uma análise de 241 estudos, com mais de 31 mil participantes, tentou descobrir quais partes fazem diferença. As três primeiras se destacaram. Acrescentar orientações de higiene do sono praticamente não mudou o resultado (Furukawa e colegas, 2024).

## Então higiene do sono não serve?

Serve como apoio. Cortar café no fim da tarde, evitar álcool, deixar o quarto escuro e silencioso e diminuir as telas à noite são bons hábitos para qualquer pessoa. Para insônia crônica, porém, a diretriz brasileira não recomenda a higiene do sono como tratamento isolado. Se você já fez tudo da lista e continua acordado às 3h, o problema não é falta de capricho com a lista.

## Pensamentos que tiram o sono

- "Se eu não dormir oito horas, amanhã vai ser um desastre." Como foram, de fato, os dias depois de noites ruins? Que nota você daria a eles?
- "Preciso dormir agora." Sono não obedece a ordem. A tarefa possível é descansar e esperar.
- "Meu corpo desaprendeu a dormir." Você dormiu em algum momento desta semana, mesmo que pouco?

Se a cabeça dispara assim que você deita, leia [como parar de pensar demais](/artigos/como-parar-de-pensar-demais).

## E os remédios?

Podem ter lugar no tratamento, e essa decisão é do médico. Se você já usa algum, não pare nem mude a dose por conta própria: a retirada de alguns medicamentos precisa ser gradual. A psicoterapia pode acontecer junto.

## Quando procurar ajuda

Procure um **médico** se houver ronco alto com pausas na respiração, vontade incômoda de mexer as pernas à noite, sono incontrolável durante o dia, suspeita de efeito de algum remédio ou relação com a menopausa. Também procure avaliação se você está dormindo muito pouco **sem sentir falta**, com energia e aceleração fora do comum.

Procure um **psicólogo** se a insônia já dura semanas, se o medo de não dormir começa no fim da tarde ou se ela veio junto com [ansiedade](/artigos/ansiedade-quando-procurar-psicologo), [desânimo](/artigos/depressao-sinais-e-tratamento) ou [esgotamento](/artigos/burnout-sinais-de-esgotamento).

Ofereço a TCC para insônia [no Eldorado, em Contagem](/psicologo-eldorado-contagem), e [online](/terapia-cognitivo-comportamental-online). Veja [como funciona o tratamento da insônia](/terapia-para-insonia-contagem), etapa por etapa. Para marcar uma conversa, use o botão do WhatsApp no fim desta página.

## Referências

- Drager, L. F. e colegas (2023). [2023 Guidelines on the diagnosis and treatment of insomnia in adults: Brazilian Sleep Association](https://doi.org/10.1055/s-0043-1776281). *Sleep Science*.
- Furukawa, Y. e colegas (2024). [Components and delivery formats of cognitive behavioral therapy for chronic insomnia in adults](https://doi.org/10.1001/jamapsychiatry.2023.5060). *JAMA Psychiatry*.
- Qaseem, A. e colegas (2016). [Management of chronic insomnia disorder in adults](https://doi.org/10.7326/M15-2175). *Annals of Internal Medicine*.
- Riemann, D. e colegas (2023). [The European Insomnia Guideline](https://doi.org/10.1111/jsr.14035). *Journal of Sleep Research*.
`,
  },
  {
    slug: "como-escolher-psicologo-em-contagem",
    title: "Como escolher um psicólogo em Contagem em 7 passos",
    description:
      "Veja como conferir o CRP no site oficial, o que perguntar antes de marcar, os sinais de alerta e como funciona o atendimento pelo SUS em Contagem.",
    date: "2026-12-16",
    updated: "2026-12-29",
    readingMinutes: 6,
    tags: ["Psicoterapia", "Contagem"],
    related: ["o-que-e-terapia-cognitivo-comportamental", "terapia-online-ou-presencial", "ansiedade-quando-procurar-psicologo"],
    content: `
Comece por três passos: confira o registro no Conselho, veja se o psicólogo atende a sua idade e o que você está vivendo e faça algumas perguntas antes de marcar. Depois, observe como você se sente nas primeiras sessões.

Este guia vale para qualquer psicólogo que você esteja avaliando em Contagem, em Belo Horizonte ou online. No fim, deixo as minhas próprias respostas.

## Psicólogo, psiquiatra, psicanalista ou terapeuta?

- **Psicólogo:** fez faculdade de Psicologia e tem registro no Conselho Regional de Psicologia (CRP). Faz psicoterapia e avaliação psicológica. Não receita remédios.
- **Psiquiatra:** é médico, com registro no Conselho Regional de Medicina (CRM). Avalia, faz diagnóstico e pode receitar remédios. Alguns também fazem psicoterapia.
- **Psicanalista:** fez uma formação em psicanálise. Pode ser psicólogo ou ter outra profissão de origem.
- **Terapeuta:** a palavra sozinha não informa a formação. Hoje, profissionais de outras áreas também podem oferecer psicoterapia, mas [os conselhos de Psicologia só fiscalizam psicólogos](https://transparencia.cfp.org.br/crp06/psicologo/cadastro-de-denuncia/).

Na dúvida, pergunte: "Qual é a sua formação e em qual conselho você tem registro?"

Psicólogo e psiquiatra podem trabalhar juntos. Se você já toma remédio, converse com o seu médico antes de mudar ou parar.

## 1. Confira o registro no site oficial

O psicólogo precisa informar o nome completo e o número do CRP quando divulga o trabalho (Código de Ética, artigo 20). Com esses dados, a consulta é rápida:

- Abra o [Cadastro Nacional de Profissionais de Psicologia](https://cadastro.cfp.org.br/), do Conselho Federal.
- Escreva o nome e escolha "Minas Gerais - CRP 4ª Região". Na busca avançada, dá para usar o número do registro.
- Veja se a situação aparece como "ativo" e se o número é o mesmo que o profissional divulga.

Em Minas Gerais, o registro começa com **CRP 04**. Quem atende online pode ter registro em outro estado. Nesse caso, mude o estado na busca.

## 2. Veja se ele atende a sua idade e a sua demanda

Alguns psicólogos atendem crianças. Outros, adolescentes, adultos, casais ou idosos. A faculdade permite atuar em qualquer área, mas o psicólogo só deve assumir o que está preparado para atender (Código de Ética, artigo 1º).

Por isso, diga em poucas palavras o que você procura e pergunte como ele costuma trabalhar com isso.

Se a terapia for para um adolescente, pelo menos um responsável precisa autorizar. A família recebe só o que for essencial para ajudar, e o restante fica em sigilo (Código de Ética, artigos 8º e 13). Veja [como funciona a terapia para adolescentes](/psicologo-para-adolescentes-contagem).

## 3. Entenda a abordagem

Abordagem é a forma de trabalhar do psicólogo. A Terapia Cognitivo-Comportamental (TCC), que é a minha, está entre as mais pesquisadas. Uma revisão com 409 estudos mostrou que ela ajuda na depressão. A mesma revisão não encontrou uma vantagem clara sobre outras psicoterapias (Cuijpers e colegas, 2023).

A sua preferência também conta. Em uma revisão de 53 estudos, quem recebeu o tipo de atendimento que preferia abandonou menos a terapia e teve resultados um pouco melhores (Swift e colegas, 2018).

Você não precisa estudar teoria para escolher. Peça ao psicólogo que explique, em palavras simples, o que acontece em uma sessão. Para conhecer a TCC, leia [o que é Terapia Cognitivo-Comportamental](/artigos/o-que-e-terapia-cognitivo-comportamental).

## 4. Pense no caminho e no formato

Um bom horário no papel pode virar falta se o trajeto for difícil. Antes de fechar, imagine a ida em um dia comum:

- De onde você vai sair: de casa, do trabalho ou da escola?
- Como fica o trânsito naquele horário?
- Dá para chegar de ônibus, de metrô ou a pé?

Se o deslocamento pesar, considere o vídeo. Veja a comparação em [terapia online ou presencial](/artigos/terapia-online-ou-presencial).

## 5. Pergunte antes de marcar

Você pode mandar uma mensagem curta. Não precisa contar a sua história toda por escrito.

> Olá! Estou procurando terapia por causa de ansiedade. Você atende essa demanda? Queria saber o valor da sessão, os horários disponíveis e se o atendimento é presencial ou online.

Na conversa, estas perguntas ajudam:

- Qual é o seu CRP e a sua formação?
- Como você trabalha com o que estou vivendo?
- Quanto tempo dura a sessão e com que frequência ela acontece?
- Qual é o valor e como posso pagar?
- Você atende pelo meu plano ou dá recibo para eu pedir reembolso?
- O que acontece se eu precisar remarcar ou faltar?
- Como vamos perceber se a terapia está ajudando?

O valor deve ser informado antes de o trabalho começar (Código de Ética, artigo 4º). Perguntar é normal.

## 6. Observe as primeiras sessões

Uma revisão de 295 estudos, com mais de 30 mil pacientes, encontrou melhores resultados quando a relação entre paciente e terapeuta era boa (Flückiger e colegas, 2018). Repare em alguns sinais:

- Você se sentiu ouvido e respeitado?
- Conseguiu fazer perguntas?
- Entendeu o que o psicólogo propôs e por quê?
- Vocês combinaram objetivos?

A primeira conversa pode ser desconfortável, e a confiança às vezes demora um pouco. Se algo incomodar, conte ao psicólogo. Se continuar assim, você pode procurar outro profissional e até pedir uma indicação.

## 7. Conheça os sinais de alerta

Tenha cuidado com quem:

- promete cura, resultado garantido ou prazo certo para você melhorar;
- evita dizer o número do registro;
- expõe histórias de pacientes que podem ser reconhecidos;
- tenta convencer você de uma religião, de uma posição política ou de um modo de viver;
- pressiona você a fechar um pacote de sessões.

Se acontecer algo grave no atendimento de um psicólogo, o [CRP de Minas Gerais explica como denunciar](https://crp04.org.br/orientacoes/fazer-uma-denuncia/).

## Atendimento pelo SUS em Contagem

Se a terapia particular não cabe no seu momento, procure a rede pública. Segundo a prefeitura, [o primeiro passo é ir à Unidade Básica de Saúde (UBS)](https://portal.contagem.mg.gov.br/portal/noticias/0/3/82242/contagem-celebra-dia-do-psicologo-e-destaca-importancia-da-saude-mental) mais perto da sua casa. Lá você passa por um acolhimento e, se precisar, é encaminhado.

A cidade também tem os Centros de Atenção Psicossocial (CAPS), para casos mais graves e persistentes. Existe uma unidade para crianças e adolescentes. Os endereços estão na [página dos CAPS de Contagem](https://portal.contagem.mg.gov.br/centros-de-atencao-psicossocial).

## Dúvidas rápidas

### Preciso de encaminhamento médico?

No atendimento particular, não. Se for usar o plano de saúde, pergunte ao plano se ele pede encaminhamento.

### As avaliações na internet ajudam?

Ajudam a ter uma ideia da pontualidade e do acolhimento. A experiência de outra pessoa não diz como será a sua, então use as avaliações junto com o registro e a conversa inicial.

### Quanto tempo leva para saber se está dando certo?

Varia de pessoa para pessoa. Combine com o psicólogo uma conversa sobre isso depois das primeiras sessões.

## As minhas respostas

- **Registro:** Caio Augusto Ferreira, CRP 04/79361.
- **Quem atendo:** adolescentes a partir de 12 anos e adultos.
- **Abordagem:** Terapia Cognitivo-Comportamental.
- **Onde:** Av. João César de Oliveira, 1632, [no Eldorado, em Contagem – MG](/psicologo-eldorado-contagem), e também [online](/terapia-cognitivo-comportamental-online).
- **Sessões:** de 50 a 60 minutos, geralmente uma vez por semana no início.
- **Pagamento:** atendimento particular, com recibo. Informo o valor pelo WhatsApp.
- **Faltas e remarcações:** as regras ficam no contrato que entrego a cada paciente.

Se quiser perguntar mais alguma coisa antes de decidir, é só me chamar no WhatsApp.

## Referências

- Conselho Federal de Psicologia (2005). [Código de Ética Profissional do Psicólogo](https://site.cfp.org.br/wp-content/uploads/2012/07/codigo-de-etica-psicologia.pdf).
- Cuijpers, P. e colegas (2023). [Cognitive behavior therapy vs. control conditions, other psychotherapies, pharmacotherapies and combined treatment for depression](https://doi.org/10.1002/wps.21069). *World Psychiatry*.
- Flückiger, C. e colegas (2018). [The alliance in adult psychotherapy: A meta-analytic synthesis](https://doi.org/10.1037/pst0000172). *Psychotherapy*.
- Swift, J. K. e colegas (2018). [The impact of accommodating client preference in psychotherapy: A meta-analysis](https://doi.org/10.1002/jclp.22680). *Journal of Clinical Psychology*.
`,
  },
  {
    slug: "crise-de-panico-o-que-fazer",
    title: "Crise de pânico: o que fazer na hora e quando buscar ajuda",
    description:
      "Entenda o que é uma crise de pânico, o que fazer durante a crise, quando procurar atendimento médico e como a TCC ajuda no tratamento.",
    date: "2026-12-16",
    updated: "2026-12-29",
    readingMinutes: 3,
    tags: ["Ansiedade", "Pânico"],
    related: ["ansiedade-quando-procurar-psicologo", "como-parar-de-pensar-demais", "tecnicas-de-regulacao-emocional"],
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

A crise é muito desconfortável, mas **costuma passar sozinha**. Pode durar de alguns minutos a uma hora, às vezes um pouco mais (Instituto Nacional de Saúde Mental dos EUA). O corpo está reagindo como se houvesse um perigo, mesmo quando não há.

> Atenção: dor no peito e falta de ar também podem ter causas médicas. Se for a primeira vez, se os sintomas forem diferentes do habitual ou se houver dúvida, procure atendimento médico (UPA ou pronto-socorro) ou ligue para o SAMU, no 192.

## O que fazer durante a crise

Algumas atitudes podem ajudar a atravessar a crise:

- **Lembre-se do que está acontecendo:** "isso é uma crise de ansiedade, é desconfortável, mas vai passar".
- **Respire devagar:** solte o ar lentamente, por mais tempo do que você inspira. Não é preciso respirar fundo demais.
- **Volte a atenção para o ambiente:** observe cinco coisas que você vê, quatro que você pode tocar, três sons ao seu redor.
- **Não lute contra as sensações:** tentar "expulsar" os sintomas costuma aumentá-los. Deixe que eles venham e passem.
- **Evite fugir automaticamente do lugar,** se você estiver em segurança. Fugir alivia na hora, mas pode reforçar o medo daquele lugar.

Essas dicas vêm de técnicas usadas na terapia. Elas não substituem o tratamento quando as crises se repetem.

## Quando a crise vira um problema maior

Ter uma crise isolada não significa ter transtorno de pânico. Em uma pesquisa com 142.949 adultos de 25 países, 13% já tinham tido pelo menos uma crise na vida. Dessas pessoas, cerca de uma em cada oito tinha o transtorno (de Jonge e colegas, 2016).

O alerta acende quando:

- as crises se repetem;
- você passa a viver com **medo de ter uma nova crise**;
- começa a evitar lugares, como ônibus, metrô, shopping, trânsito ou ficar sozinho;
- a rotina, o trabalho e a vida social ficam limitados.

Nesses casos, vale procurar um psicólogo e, quando indicado, uma avaliação psiquiátrica. O tratamento pode incluir psicoterapia, medicamentos ou os dois (Manual MSD).

## Como a TCC ajuda no pânico

A **Terapia Cognitivo-Comportamental** é uma das abordagens mais estudadas para o transtorno de pânico. Uma análise de 72 estudos, com 4.064 participantes, indica que enfrentar as sensações físicas de forma planejada é uma das partes que mais contribuem para o resultado (Pompoli e colegas, 2018).

No tratamento, trabalhamos para:

- entender o ciclo do pânico: sensação no corpo → interpretação catastrófica → mais medo → mais sintomas (Clark, 1986);
- aprender a reinterpretar as sensações físicas;
- enfrentar aos poucos, e de forma planejada, as sensações e os lugares que passaram a ser evitados;
- prevenir recaídas.

Cada plano é construído com a pessoa, no ritmo dela. Leia também [Ansiedade: quando é hora de procurar um psicólogo?](/artigos/ansiedade-quando-procurar-psicologo)

## Atendimento em Contagem e online

Atendo pessoas com crises de pânico e outros quadros de ansiedade no Eldorado, em Contagem – MG, e online. Conheça a página de [terapia para ansiedade em Contagem](/terapia-para-ansiedade-contagem) ou chame no WhatsApp para tirar dúvidas.

## Referências

- Clark, D. M. (1986). [A cognitive approach to panic](https://doi.org/10.1016/0005-7967%2886%2990011-2). *Behaviour Research and Therapy*.
- de Jonge, P. e colegas (2016). [Cross-national epidemiology of panic disorder and panic attacks](https://doi.org/10.1002/da.22572). *Depression and Anxiety*.
- Instituto Nacional de Saúde Mental dos EUA (NIMH). [Panic disorder: what you need to know](https://www.nimh.nih.gov/health/publications/panic-disorder-when-fear-overwhelms).
- Manual MSD, versão saúde para a família. [Ataques de pânico e síndrome do pânico](https://www.msdmanuals.com/pt/casa/dist%C3%BArbios-de-sa%C3%BAde-mental/ansiedade-e-transtornos-relacionados-ao-estresse/ataques-de-p%C3%A2nico-e-s%C3%ADndrome-do-p%C3%A2nico).
- Pompoli, A. e colegas (2018). [Dismantling cognitive-behaviour therapy for panic disorder](https://doi.org/10.1017/S0033291717003919). *Psychological Medicine*.
`,
  },
  {
    slug: "depressao-sinais-e-tratamento",
    title: "Depressão: sinais, mitos e como a terapia pode ajudar",
    description:
      "Tristeza que não passa, desânimo e falta de prazer? Conheça os sinais da depressão, os mitos mais comuns e como a TCC ajuda no tratamento.",
    date: "2026-12-16",
    updated: "2026-12-29",
    readingMinutes: 3,
    tags: ["Depressão", "Saúde mental"],
    related: ["insonia-o-que-fazer", "distorcoes-cognitivas", "como-escolher-psicologo-em-contagem"],
    content: `
Todo mundo tem dias tristes. A depressão é diferente: ela **dura semanas, pesa no corpo e na mente e tira a vontade de fazer até o que antes dava prazer**.

Em 2019, um em cada dez adultos brasileiros disse já ter recebido o diagnóstico (Brito e colegas, 2022). Mesmo tão comum, a depressão ainda é cercada de mitos que atrasam a busca por ajuda.

## Sinais mais comuns

Os sinais variam de pessoa para pessoa, mas alguns são frequentes:

- tristeza ou sensação de vazio na maior parte do dia;
- perda de interesse ou prazer em atividades de que gostava;
- cansaço e falta de energia, mesmo sem esforço;
- alterações no sono ([insônia](/artigos/insonia-o-que-fazer) ou sono em excesso) e no apetite;
- dificuldade de concentração e de tomar decisões;
- sentimento de culpa ou de não ter valor;
- isolamento de amigos e familiares;
- irritabilidade, especialmente em [adolescentes](/psicologo-para-adolescentes-contagem).

Quando vários desses sinais aparecem juntos por **duas semanas ou mais** e atrapalham a rotina, é hora de procurar avaliação profissional (OPAS).

## Mitos sobre a depressão

### "É falta de força de vontade"

Não é. A depressão envolve fatores biológicos, psicológicos e sociais (OPAS). Dizer para alguém "reagir" costuma aumentar a culpa, e não ajuda.

### "Depressão é só tristeza"

A tristeza é um dos sinais, mas não o único. Muitas pessoas relatam mais cansaço, irritação e falta de vontade do que tristeza propriamente.

### "Se eu tenho motivos para estar feliz, não posso estar deprimido"

A depressão pode acontecer com qualquer pessoa, mesmo quando "está tudo bem" por fora.

### "Terapia é só desabafar"

Desabafar ajuda, mas a psicoterapia vai além: tem objetivos, estratégias e acompanhamento da evolução.

## Como a TCC ajuda na depressão

A **Terapia Cognitivo-Comportamental** é a psicoterapia mais estudada para depressão. Uma análise de 409 estudos, com 52.702 pacientes, encontrou efeito de moderado a grande em comparação com a lista de espera ou o cuidado habitual (Cuijpers e colegas, 2023).

Alguns caminhos trabalhados:

- **Ativação comportamental:** retomar aos poucos atividades que trazem sentido e prazer, quebrando o ciclo de inatividade e desânimo. Em um estudo com 440 adultos, essa parte sozinha não ficou atrás da TCC completa (Richards e colegas, 2016);
- **Reestruturação cognitiva:** identificar pensamentos muito negativos sobre si, o mundo e o futuro, e avaliá-los de forma mais realista;
- **Resolução de problemas:** lidar de forma prática com as situações que pesam no dia a dia;
- **Prevenção de recaídas:** reconhecer sinais de alerta e saber o que fazer.

Em alguns casos, a combinação de psicoterapia com medicação, indicada por um psiquiatra, é o caminho mais adequado. Em 101 estudos, a maioria com depressão moderada a grave, os dois juntos tiveram melhor resposta do que cada um sozinho (Cuijpers e colegas, 2020). Posso orientar essa busca quando fizer sentido. Veja, etapa por etapa, [como funciona o tratamento da depressão](/terapia-para-depressao-contagem).

> Se você estiver pensando em se machucar ou em tirar a própria vida, procure ajuda agora: CVV, ligação gratuita no 188 (24 horas) ou cvv.org.br. Em emergências, ligue para o SAMU, no 192, ou vá a uma UPA.

## Atendimento em Contagem e online

Atendo adolescentes e adultos no [consultório do Eldorado, em Contagem – MG](/psicologo-eldorado-contagem), e também por [terapia online](/terapia-cognitivo-comportamental-online). Se você se reconheceu neste texto, pode me chamar no WhatsApp para conversarmos.

## Referências

- Brito, V. C. A. e colegas (2022). [Prevalência de depressão autorreferida no Brasil: Pesquisa Nacional de Saúde 2019 e 2013](https://doi.org/10.1590/SS2237-9622202200006.especial). *Epidemiologia e Serviços de Saúde*.
- Cuijpers, P. e colegas (2020). [A network meta-analysis of the effects of psychotherapies, pharmacotherapies and their combination in the treatment of adult depression](https://doi.org/10.1002/wps.20701). *World Psychiatry*.
- Cuijpers, P. e colegas (2023). [Cognitive behavior therapy vs. control conditions, other psychotherapies, pharmacotherapies and combined treatment for depression](https://doi.org/10.1002/wps.21069). *World Psychiatry*.
- Organização Pan-Americana da Saúde (OPAS). [Depressão](https://www.paho.org/pt/topicos/depressao).
- Richards, D. A. e colegas (2016). [Cost and outcome of behavioural activation versus cognitive behavioural therapy for depression](https://doi.org/10.1016/S0140-6736%2816%2931140-0). *The Lancet*.
`,
  },
  {
    slug: "burnout-sinais-de-esgotamento",
    title: "Burnout: sinais de esgotamento no trabalho e o que fazer",
    description:
      "Cansaço que não passa, distanciamento do trabalho e sensação de ineficácia. Veja os sinais de burnout e como a psicoterapia ajuda na recuperação.",
    date: "2026-12-16",
    updated: "2026-12-29",
    readingMinutes: 3,
    tags: ["Burnout", "Trabalho"],
    related: ["autocobranca-e-perfeccionismo", "como-dizer-nao", "insonia-o-que-fazer"],
    content: `
Acordar já cansado, sentir aperto só de pensar no trabalho, não conseguir desligar no fim de semana. Para muita gente em Contagem e na região metropolitana de BH, a rotina inclui longas jornadas, trânsito e pouco tempo para descanso. Quando esse desgaste vira algo constante, pode ser **burnout**.

## O que é burnout

O burnout, ou síndrome do esgotamento profissional, é reconhecido pela Organização Mundial da Saúde como um fenômeno ligado ao **estresse crônico no trabalho que não foi bem administrado**. O termo vale só para o contexto do trabalho. O burnout tem três características (OPAS, 2019):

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

Os sinais podem se parecer com os de ansiedade e depressão, e às vezes aparecem juntos. Uma revisão de estudos encontrou ligação entre os três, mas concluiu que são problemas diferentes (Koutsimani e colegas, 2019). Por isso, uma avaliação profissional ajuda a entender o que está acontecendo.

## O que fazer

- **Leve os sinais a sério:** em pesquisas que acompanharam trabalhadores ao longo do tempo, o burnout foi seguido por problemas como insônia, sintomas depressivos, dores e faltas ao trabalho (Salvagioni e colegas, 2017).
- **Converse com um profissional de saúde:** psicólogo e, quando necessário, médico ou psiquiatra, que podem avaliar inclusive a necessidade de afastamento. No SUS, a Rede de Atenção Psicossocial também oferece esse cuidado (Ministério da Saúde).
- **Reveja limites possíveis:** pausas, horários, demandas e o que está ao seu alcance mudar.
- **Recupere o básico:** sono, alimentação, movimento e tempo com pessoas importantes.

## Como a psicoterapia ajuda

Na **Terapia Cognitivo-Comportamental**, trabalhamos para:

- identificar o que está sobrecarregando você e o que mantém o ciclo de esgotamento;
- lidar com o [perfeccionismo e a autocobrança](/artigos/autocobranca-e-perfeccionismo) e com a dificuldade de [dizer "não"](/artigos/como-dizer-nao);
- desenvolver estratégias de [manejo do estresse](/terapia-para-estresse-contagem) e de organização;
- planejar, com cuidado, a volta à rotina ou mudanças de carreira, quando for o caso.

Uma análise de 36 estudos sobre estresse no trabalho encontrou os maiores efeitos nos programas baseados em TCC (Richardson e Rothstein, 2008).

Para quem já está com burnout mais grave, as pesquisas ainda são poucas. Uma revisão de oito estudos viu volta mais rápida ao trabalho, mas sem melhora clara da exaustão. Os programas que funcionaram incluíam conversa com o empregador (Perski e colegas, 2017). Por isso, mudar as condições de trabalho também conta.

> O objetivo não é apenas "aguentar mais", e sim construir uma relação mais sustentável com o trabalho.

## Atendimento em Contagem e online

Atendo adultos com esgotamento e estresse no trabalho no Eldorado, em Contagem – MG, e também [online](/terapia-cognitivo-comportamental-online), opção prática para quem tem a agenda cheia. Chame no WhatsApp para tirar dúvidas ou agendar.

## Referências

- Koutsimani, P., Montgomery, A. e Georganta, K. (2019). [The relationship between burnout, depression, and anxiety](https://doi.org/10.3389/fpsyg.2019.00284). *Frontiers in Psychology*.
- Ministério da Saúde. [Síndrome de Burnout](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/sindrome-de-burnout).
- Organização Pan-Americana da Saúde (OPAS, 2019). [CID: burnout é um fenômeno ocupacional](https://www.paho.org/pt/noticias/28-5-2019-cid-burnout-e-um-fenomeno-ocupacional).
- Perski, O. e colegas (2017). [A systematic review and meta-analysis of tertiary interventions in clinical burnout](https://doi.org/10.1111/sjop.12398). *Scandinavian Journal of Psychology*.
- Richardson, K. M. e Rothstein, H. R. (2008). [Effects of occupational stress management intervention programs](https://doi.org/10.1037/1076-8998.13.1.69). *Journal of Occupational Health Psychology*.
- Salvagioni, D. A. J. e colegas (2017). [Physical, psychological and occupational consequences of job burnout](https://doi.org/10.1371/journal.pone.0185781). *PLoS One*.
`,
  },
  {
    slug: "ansiedade-quando-procurar-psicologo",
    title: "Ansiedade: quando é hora de procurar um psicólogo?",
    description:
      "Entenda a diferença entre a ansiedade do dia a dia e a que merece atenção, os sinais mais comuns e como a psicoterapia pode ajudar.",
    date: "2026-12-10",
    updated: "2026-12-29",
    readingMinutes: 3,
    tags: ["Ansiedade", "Saúde mental"],
    related: ["como-parar-de-pensar-demais", "crise-de-panico-o-que-fazer", "insonia-o-que-fazer"],
    content: `
Sentir ansiedade faz parte da vida. Ela aparece antes de uma prova, de uma entrevista de emprego ou de uma conversa difícil, e costuma passar quando a situação termina. Em doses moderadas, ela até ajuda: deixa a gente mais atento e preparado.

O problema começa quando a ansiedade **deixa de ser pontual e passa a ocupar espaço demais** na rotina. Neste artigo, explico como diferenciar uma coisa da outra e quando vale a pena buscar ajuda profissional.

## Ansiedade comum x ansiedade que merece atenção

A ansiedade do dia a dia tem um motivo claro, é proporcional à situação e diminui quando ela passa. Já a ansiedade que merece atenção costuma:

- aparecer sem um motivo claro ou de forma desproporcional ao que está acontecendo;
- durar semanas ou meses, e não apenas alguns dias;
- atrapalhar o sono, o trabalho, os estudos ou os relacionamentos;
- fazer você evitar lugares, pessoas ou situações para não sentir desconforto.

Os transtornos de ansiedade são os transtornos mentais mais comuns no mundo. Há tratamento eficaz, mas só cerca de uma em cada quatro pessoas com o problema recebe algum cuidado (Organização Mundial da Saúde, 2026).

## Sinais mais comuns

A ansiedade se manifesta no corpo, nos pensamentos e no comportamento. Alguns sinais frequentes:

- **No corpo:** tensão muscular, coração acelerado, falta de ar, aperto no peito, dor de estômago, cansaço constante.
- **Nos pensamentos:** preocupação excessiva, sensação de que algo ruim vai acontecer, dificuldade de ["desligar" a mente](/artigos/como-parar-de-pensar-demais).
- **No comportamento:** adiar tarefas, evitar situações, irritabilidade, dificuldade de concentração.

> Ter um ou outro desses sinais de vez em quando é normal. O alerta acende quando eles são frequentes, intensos e começam a limitar a sua vida.

## Quando procurar um psicólogo

Vale buscar ajuda quando a ansiedade está te impedindo de fazer coisas que são importantes para você, quando você sente que perdeu o controle das preocupações ou quando o sofrimento já dura bastante tempo. Não é preciso esperar "ficar muito ruim" para começar. Se não souber por onde começar, veja [como escolher um psicólogo em Contagem](/artigos/como-escolher-psicologo-em-contagem).

Se os sintomas físicos forem intensos, também é importante passar por uma avaliação médica para descartar outras causas.

## Como a psicoterapia pode ajudar

A **Terapia Cognitivo-Comportamental (TCC)** é uma das abordagens mais estudadas para ansiedade. Em uma análise de 41 estudos, com 2.843 pacientes, ela funcionou melhor do que o placebo, com efeito moderado (Carpenter e colegas, 2018).

Outra revisão, de 69 estudos, encontrou vantagem também de 6 a 12 meses depois do tratamento. Os autores avisam que a maioria desses estudos era de baixa qualidade (van Dis e colegas, 2020).

Na prática, trabalhamos juntos para:

- entender o que dispara e o que mantém a ansiedade;
- identificar pensamentos automáticos e [aprender a questioná-los](/artigos/distorcoes-cognitivas);
- desenvolver estratégias para lidar com o desconforto, em vez de apenas evitá-lo;
- retomar, aos poucos, as atividades que a ansiedade vinha limitando.

Cada pessoa tem o seu ritmo, e o plano é construído em conjunto. Se quiser entender melhor como funciona, veja a página sobre [terapia para ansiedade em Contagem](/terapia-para-ansiedade-contagem) ou leia [O que é a Terapia Cognitivo-Comportamental](/artigos/o-que-e-terapia-cognitivo-comportamental).

## Atendimento em Contagem e online

Atendo adolescentes e adultos presencialmente [no Eldorado, em Contagem – MG](/psicologo-eldorado-contagem), e também [online](/terapia-cognitivo-comportamental-online). Se você se identificou com este texto, pode me chamar no WhatsApp para tirar dúvidas ou agendar uma primeira conversa.

## Referências

- Carpenter, J. K. e colegas (2018). [Cognitive behavioral therapy for anxiety and related disorders](https://doi.org/10.1002/da.22728). *Depression and Anxiety*.
- Organização Mundial da Saúde (2026). [Anxiety disorders](https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders).
- van Dis, E. A. M. e colegas (2020). [Long-term outcomes of cognitive behavioral therapy for anxiety-related disorders](https://doi.org/10.1001/jamapsychiatry.2019.3986). *JAMA Psychiatry*.
`,
  },
  {
    slug: "o-que-e-terapia-cognitivo-comportamental",
    title: "O que é a Terapia Cognitivo-Comportamental (TCC)?",
    description:
      "Como funciona a TCC, o que acontece nas sessões, para quais demandas ela é indicada e o que esperar do processo terapêutico.",
    date: "2026-12-10",
    updated: "2026-12-29",
    readingMinutes: 3,
    tags: ["TCC", "Psicoterapia"],
    related: ["distorcoes-cognitivas", "terapia-online-ou-presencial", "como-escolher-psicologo-em-contagem"],
    content: `
A Terapia Cognitivo-Comportamental, ou **TCC**, é uma das abordagens de psicoterapia mais pesquisadas no mundo (David, Cristea e Hofmann, 2018). Ela parte de uma ideia simples: a forma como interpretamos as situações influencia o que sentimos e como agimos (Knapp e Beck, 2008).

## A ideia central: pensamentos, emoções e comportamentos

Imagine que um amigo não responde sua mensagem. Se você pensa "ele deve estar ocupado", provavelmente segue o dia tranquilo. Se pensa "fiz algo errado, ele está chateado comigo", pode sentir ansiedade ou tristeza, e talvez até evitar falar com ele.

A situação é a mesma; o que muda é a interpretação. Na TCC, aprendemos a **perceber esses pensamentos automáticos**, avaliar se eles fazem sentido e construir formas mais equilibradas e úteis de olhar para o que acontece. Veja exemplos na [lista de distorções cognitivas](/artigos/distorcoes-cognitivas).

## Como são as sessões

A TCC é uma terapia **estruturada e colaborativa**. Em geral, as sessões têm:

- uma conversa sobre como foi a semana e o que é mais importante trabalhar naquele dia;
- o uso de técnicas para compreender e lidar com o problema escolhido;
- a combinação de pequenas tarefas para praticar entre uma sessão e outra.

Essas tarefas não são "dever de casa" no sentido escolar: são formas de levar o que é trabalhado no consultório para a vida real, que é onde a mudança acontece. Em uma análise de 17 estudos, com 2.312 pessoas, quem fazia mais essas tarefas tendia a ter resultados melhores (Kazantzis e colegas, 2016).

## Para quais demandas a TCC é indicada

Há muitas pesquisas sobre o uso da TCC em diversas situações, como:

- [ansiedade](/terapia-para-ansiedade-contagem), [crises de pânico](/artigos/crise-de-panico-o-que-fazer) e fobias;
- [depressão](/terapia-para-depressao-contagem);
- [TOC](/terapia-para-toc-contagem) (transtorno obsessivo-compulsivo);
- [fobia social](/terapia-para-fobia-social-contagem) e timidez intensa;
- [estresse](/terapia-para-estresse-contagem), [autoestima](/terapia-para-autoestima-contagem) e dificuldades nos relacionamentos;
- apoio a pessoas com [TDAH](/terapia-para-tdah-contagem) na organização da rotina.

Um trabalho que reuniu 494 revisões, com mais de 221 mil participantes, encontrou um benefício modesto, mas consistente, da TCC na qualidade de vida em diferentes problemas de saúde (Fordham e colegas, 2021).

Cada caso é avaliado individualmente. Em algumas situações, o acompanhamento com psiquiatra pode ser indicado junto com a terapia.

## Quanto tempo dura?

Não existe um número fixo de sessões. A TCC costuma trabalhar com objetivos definidos em conjunto, e o andamento é revisado ao longo do processo. A duração depende da demanda, do momento de vida e do ritmo de cada pessoa.

Para ter uma ideia, uma revisão de 26 estudos sobre psicoterapia em geral encontrou os melhores resultados entre 4 e 26 sessões, conforme o problema e o serviço. Sessões semanais pareciam acelerar a melhora (Robinson e colegas, 2020). Quadros crônicos costumam precisar de mais tempo (Knapp e Beck, 2008).

> O objetivo, no longo prazo, é que você desenvolva autonomia, ou seja, que consiga usar por conta própria as ferramentas aprendidas na terapia.

## Como começar

A primeira sessão é um espaço para nos conhecermos: você conta o que te trouxe até ali e eu explico como trabalho. Atendo presencialmente [no Eldorado, em Contagem – MG](/psicologo-eldorado-contagem), e também com [TCC online](/terapia-cognitivo-comportamental-online). Se quiser saber mais, leia também [Terapia online ou presencial: qual escolher?](/artigos/terapia-online-ou-presencial).

## Referências

- David, D., Cristea, I. e Hofmann, S. G. (2018). [Why cognitive behavioral therapy is the current gold standard of psychotherapy](https://doi.org/10.3389/fpsyt.2018.00004). *Frontiers in Psychiatry*.
- Fordham, B. e colegas (2021). [The evidence for cognitive behavioural therapy in any condition, population or context](https://doi.org/10.1017/S0033291720005292). *Psychological Medicine*.
- Kazantzis, N. e colegas (2016). [Quantity and quality of homework compliance](https://doi.org/10.1016/j.beth.2016.05.002). *Behavior Therapy*.
- Knapp, P. e Beck, A. T. (2008). [Fundamentos, modelos conceituais, aplicações e pesquisa da terapia cognitiva](https://doi.org/10.1590/S1516-44462008000600002). *Revista Brasileira de Psiquiatria*.
- Robinson, L., Delgadillo, J. e Kellett, S. (2020). [The dose-response effect in routinely delivered psychological therapies](https://doi.org/10.1080/10503307.2019.1566676). *Psychotherapy Research*.
`,
  },
  {
    slug: "terapia-online-ou-presencial",
    title: "Terapia online ou presencial: qual escolher?",
    description:
      "Terapia online funciona? Compare com a presencial, veja o que dizem as pesquisas, quando cada uma é melhor e seis perguntas para decidir.",
    date: "2026-12-10",
    updated: "2026-12-29",
    readingMinutes: 5,
    tags: ["Terapia online", "Psicoterapia"],
    related: ["o-que-e-terapia-cognitivo-comportamental", "como-escolher-psicologo-em-contagem", "ansiedade-quando-procurar-psicologo"],
    content: `
Escolha o formato que você consegue manter toda semana. As pesquisas encontram resultados parecidos entre a terapia por vídeo e a presencial para muitas demandas. Por isso, o que costuma decidir é a sua rotina, a privacidade que você tem em casa e o momento que está vivendo. Em situações de crise ou risco, o atendimento de perto vem primeiro.

## As diferenças na prática

- **Tempo:** no presencial, a ida e a volta entram na conta. No online, você ocupa só o horário da sessão, de 50 a 60 minutos.
- **Privacidade:** o consultório já é reservado. Em casa, você precisa de um lugar onde ninguém escute.
- **Concentração:** no consultório há menos interrupções. No online, celular, campainha e família disputam a sua atenção.
- **Distância:** no presencial, conta morar ou trabalhar perto. No online, o psicólogo pode estar em outra cidade ou em outro estado.
- **Comunicação:** pessoalmente, dá para perceber gestos e postura. Por vídeo, o rosto aparece de perto e parte do corpo fica fora da tela.
- **Imprevistos:** no presencial, trânsito e chuva. No online, internet e bateria.

## A terapia online funciona?

Para muitas pessoas, sim. Uma revisão que reuniu dezenas de estudos encontrou uma diferença muito pequena entre a psicoterapia por vídeo e a presencial. As maiores melhoras apareceram nos tratamentos com a Terapia Cognitivo-Comportamental (TCC) e nos casos de ansiedade, depressão e estresse pós-traumático (Fernandez e colegas, 2021).

Uma análise mais recente juntou 12 ensaios clínicos, com 900 adultos, e também não encontrou diferença significativa na redução dos sintomas. Os autores fazem uma ressalva: ainda há poucos estudos desse tipo, e os resultados variam bastante de um para outro (Meyer-Keirath e colegas, 2026).

Com crianças e adolescentes, uma revisão de 12 estudos aponta na mesma direção, mas os próprios autores consideram o resultado preliminar (von Wirth e colegas, 2025).

Esses números falam de grupos, e a sua experiência pode ser outra. Combine com o psicólogo, logo no começo, quando vocês vão avaliar se o formato está ajudando.

## O vínculo fica mais frio pela tela?

É uma dúvida comum. Uma revisão de 18 estudos comparou como pacientes e terapeutas avaliavam a relação entre eles, por vídeo e pessoalmente, e não encontrou diferença significativa (Seuling e colegas, 2024).

Pode acontecer de as primeiras sessões parecerem estranhas. Se continuar assim depois de algumas semanas, diga ao seu psicólogo. Dá para ajustar o lugar, o horário ou o formato.

## Quando o presencial costuma ser melhor

- Você não tem um lugar reservado em casa, ou mora com alguém sobre quem precisa falar.
- A sua internet cai com frequência.
- Você já passa o dia em frente à tela.
- Em casa, você se distrai ou acaba resolvendo outras coisas.
- Sair de casa faz parte do que você quer trabalhar, como pode acontecer na [fobia social](/terapia-para-fobia-social-contagem) ou na [depressão](/terapia-para-depressao-contagem).

## Quando o online costuma ser melhor

- O deslocamento faria você faltar.
- Você mora longe, viaja a trabalho ou vai mudar de cidade.
- Você procura uma abordagem que não encontra por perto.
- Você cuida de alguém ou tem dificuldade para se locomover.
- Você se sente mais à vontade para falar no seu próprio espaço.

## Quando o online sozinho não é indicado

A regra do Conselho Federal de Psicologia orienta o psicólogo a considerar o atendimento presencial, junto com o online ou no lugar dele, em situações de risco à vida, violência, violação de direitos, urgência e emergência (Resolução CFP nº 9, de 2024).

Quem vive com uma pessoa agressiva também pode não ter segurança para falar de casa. Nesse caso, o consultório protege melhor a conversa.

> Em uma emergência, ligue para o SAMU, no 192, ou vá ao pronto atendimento mais próximo.

## A terapia online é regulamentada?

Sim. Valem a mesma ética e o mesmo sigilo do consultório. O psicólogo precisa ter registro ativo no Conselho Regional, pode atender pessoas de qualquer estado do Brasil e deve explicar quais recursos usa para proteger a conversa.

Antes de começar, procure o nome ou o CRP no [Cadastro Nacional de Profissionais de Psicologia](https://cadastro.cfp.org.br/). Se você leu que também é preciso conferir a plataforma e-Psi, essa exigência [deixou de existir em 2024](https://transparencia.cfp.org.br/crp12/pergunta-frequente/atendimentopsicologicoonline/).

## Como se preparar para a sessão online

- **Escolha um lugar com porta.** Se não houver, um carro estacionado em local seguro pode servir.
- **Use fone de ouvido.** Assim ninguém escuta o outro lado da conversa.
- **Avise quem mora com você** que vai estar ocupado naquele horário. Você não precisa dizer o motivo.
- **Apoie o celular ou o computador.** Segurar o aparelho por quase uma hora cansa.
- **Silencie as notificações** e confira a internet e a bateria antes.
- **Deixe dez minutos livres depois,** para não sair da sessão direto para uma reunião.
- **Combine o que fazer se a ligação cair.** No meu atendimento, tentamos reconectar. Se não der, continuamos por telefone ou marcamos outro horário.

## Dá para combinar os dois?

Dá. Você pode começar no consultório e usar o vídeo nas viagens ou nas semanas mais corridas. Também pode começar online e passar para o presencial. O que ajuda é manter um horário fixo na agenda, seja qual for o formato.

## Seis perguntas para decidir

- Em qual formato eu faltaria menos nos próximos três meses?
- Tenho um lugar em casa onde ninguém me escuta?
- O caminho até o consultório me ajudaria a entrar no clima da sessão ou só me cansaria?
- Minha internet aguenta uma hora de vídeo?
- Eu falo mais à vontade no meu espaço ou fora dele?
- Estou em uma situação de risco, que pede atendimento de perto?

Se as respostas ficarem divididas, escolha um formato, experimente por algumas sessões e reavalie com o psicólogo.

## Dúvidas rápidas

### Adolescente pode fazer terapia online?

Pode, com a autorização de pelo menos um responsável. Atendo a partir de 12 anos. O adolescente também precisa de um lugar onde consiga falar sem que a família escute. Veja [como funciona a terapia para adolescentes](/psicologo-para-adolescentes-contagem).

### A sessão online é gravada?

No meu atendimento, não. Em qualquer atendimento, você pode perguntar isso antes de começar.

### A sessão online é mais barata?

Depende do profissional. Pergunte o valor dos dois formatos e some o que gastaria com transporte.

## Atendimento em Contagem e online

Meu consultório fica na Av. João César de Oliveira, 1632, [no Eldorado, em Contagem – MG](/psicologo-eldorado-contagem), com acesso para quem vem de Belo Horizonte e Betim. Para quem está mais longe, a [TCC online](/terapia-cognitivo-comportamental-online) funciona para todo o Brasil.

Se a dúvida for sobre o profissional, veja [como escolher um psicólogo em Contagem](/artigos/como-escolher-psicologo-em-contagem). Se for sobre o formato, é só me chamar no WhatsApp.

## Referências

- Conselho Federal de Psicologia (2024). [Resolução CFP nº 9, de 18 de julho de 2024](https://www.legisweb.com.br/legislacao/?id=462577).
- Fernandez, E. e colegas (2021). [Live psychotherapy by video versus in-person: A meta-analysis of efficacy and its relationship to types and targets of treatment](https://doi.org/10.1002/cpp.2594). *Clinical Psychology & Psychotherapy*.
- Meyer-Keirath, C. e colegas (2026). [Comparing video-based and face-to-face psychotherapy: Systematic review and multilevel meta-analysis across mental disorders](https://doi.org/10.2196/89177). *Journal of Medical Internet Research*.
- Seuling, P. D. e colegas (2024). [Therapeutic alliance in videoconferencing psychotherapy compared to psychotherapy in person](https://doi.org/10.1177/1357633X231161774). *Journal of Telemedicine and Telecare*.
- von Wirth, E. e colegas (2025). [Effectiveness of videoconference-delivered psychotherapy for children, adolescents, and their parents](https://doi.org/10.1177/1357633X231199784). *Journal of Telemedicine and Telecare*.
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
