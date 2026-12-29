# Como publicar um artigo no site

Tudo é feito pelo site do GitHub, sem instalar nada. Quando você salva (commit), a Vercel
publica o site sozinha em 1 a 2 minutos.

## 1. Abrir o arquivo dos artigos

1. Entre em https://github.com/caiobacaioba/Site-caio-3222
2. Abra a pasta `src` → `web` → `content` → arquivo `articles.ts`
3. Clique no ícone de **lápis** (Edit this file), no canto superior direito do arquivo.

## 2. Colar o modelo

Logo abaixo da linha `export const articles: Article[] = [`, cole este modelo
(o artigo mais novo fica em cima):

```
  {
    slug: "endereco-do-artigo",
    title: "Título do artigo",
    description: "Resumo de uma ou duas frases que aparece no Google.",
    date: "2027-01-15",
    readingMinutes: 4,
    tags: ["Tema 1", "Tema 2"],
    content: `
Primeiro parágrafo do texto.

## Título de uma seção

Outro parágrafo. Use **negrito** para destacar e *itálico* quando quiser.

- item de uma lista
- outro item

> Uma frase em destaque.

Link para outro artigo: [texto do link](/artigos/o-que-e-terapia-cognitivo-comportamental)
`,
  },
```

## 3. Preencher os campos

| Campo | O que colocar |
|---|---|
| `slug` | O final do endereço: `psicaioaugusto.com.br/artigos/<slug>`. Só letras minúsculas, sem acento, palavras separadas por hífen. Ex.: `como-lidar-com-a-insonia` |
| `title` | Título do artigo (ideal: até ~60 caracteres). |
| `description` | Resumo que aparece no Google (ideal: até ~155 caracteres). |
| `date` | Data no formato ANO-MÊS-DIA, ex.: `2027-01-15`. |
| `readingMinutes` | Tempo de leitura em minutos (mais ou menos 1 minuto a cada 200 palavras). |
| `tags` | Um a três temas, entre aspas, separados por vírgula. |
| `related` | Opcional. O final do endereço de até três artigos para aparecer em "Leia também", ex.: `related: ["como-dizer-nao"],`. Sem esta linha, aparecem os mais novos. |
| `content` | O texto, entre as crases `` ` `` (já estão no modelo). |

### Marcação do texto

- Deixe **uma linha em branco** entre parágrafos.
- `## ` no começo da linha = título de seção; `### ` = subtítulo.
- `- ` no começo da linha = item de lista (itens seguidos, sem linha em branco entre eles).
- `> ` no começo = frase em destaque.
- `**palavra**` = negrito; `*palavra*` = itálico.
- `[texto](endereço)` = link.

### Cuidados para não quebrar o site

- Mantenha as **aspas** `"` em volta de slug, title, description, date e tags.
- Mantenha a **vírgula** depois de cada `}` (inclusive a do seu artigo).
- Dentro do texto, **não use a crase** `` ` `` (use aspas normais).
- Se o site não atualizar depois do commit, olhe o painel da Vercel: um erro de digitação
  aparece como deploy com falha, e o site continua na versão anterior (nada sai do ar).

## 4. Salvar e publicar

1. Clique em **Commit changes…** (botão verde).
2. Escreva algo como "Novo artigo: insônia" e confirme.
3. Em 1–2 minutos o artigo aparece em https://psicaioaugusto.com.br/artigos

## 5. Avisar o Google (opcional, mas recomendado)

A página do artigo e a lista de endereços do site (`sitemap.xml`) são criadas sozinhas
na publicação. Não é preciso editar mais nenhum arquivo.

1. No Google Search Console, use "Inspeção de URL" com o endereço do artigo.
2. Clique em "Solicitar indexação".

## Dicas de conteúdo

- Escreva sobre as dúvidas que os pacientes trazem com frequência: elas são o que as pessoas pesquisam no Google.
- Mencione naturalmente onde você atende ("em Contagem", "no Eldorado") quando fizer sentido.
- Ligue um artigo a outro com links. Isso ajuda o leitor e o Google.
- Evite prometer resultados ou prazos, e não use casos de pacientes, mesmo anônimos, sem cuidado com o sigilo (Código de Ética do CFP).
