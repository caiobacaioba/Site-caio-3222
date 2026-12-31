import { whatsappLink } from "./whatsapp";

/**
 * VISITAS QUE VÊM DE ANÚNCIO
 *
 * O anúncio do Google abre o site com "?de=anuncio" no fim do endereço (campo "Sufixo do URL final").
 * Nessas visitas, a mensagem do WhatsApp já sai escrita "Vim pelo seu anúncio no Google": é assim que o Caio
 * conta quantos contatos o anúncio trouxe. Nada é guardado no aparelho nem enviado a outro serviço.
 */
const MARCA = "de";
const VALOR = "anuncio";
const FRASE = "Vim pelo seu anúncio no Google";

/** Vista uma vez, quando o site abre: vale também ao passar de um artigo para outro sem recarregar a página. */
export const veioDeAnuncio =
  typeof window !== "undefined" && new URLSearchParams(window.location.search).get(MARCA) === VALOR;

/** Troca "Vim pelo seu site" pela frase do anúncio. No formulário, a frase entra depois do "Olá, Caio!". */
export function mensagemDeAnuncio(mensagem: string) {
  if (mensagem.startsWith("Olá, Caio! Vim pelo seu site")) return mensagem.replace("Vim pelo seu site", FRASE);
  return mensagem.replace("Olá, Caio!", `Olá, Caio! ${FRASE}.`);
}

/** Ajusta o link no momento do toque. Quem só passa pelo site sem anúncio não é afetado. */
export function marcarLinksDoAnuncio() {
  if (!veioDeAnuncio) return;

  const ajustar = (e: Event) => {
    const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
    if (!link || link.dataset.anuncio) return;
    const url = new URL(link.href);

    if (url.hostname === "wa.me") {
      const mensagem = url.searchParams.get("text") ?? new URL(whatsappLink()).searchParams.get("text")!;
      link.href = whatsappLink(mensagemDeAnuncio(mensagem));
      link.dataset.anuncio = "sim";
    } else if (url.origin === window.location.origin) {
      // A marca acompanha a pessoa para as outras páginas do site.
      url.search = url.pathname === window.location.pathname ? window.location.search : `?${MARCA}=${VALOR}`;
      link.href = url.href;
    }
  };

  // Toque normal, botão do meio e "abrir em nova aba".
  for (const evento of ["click", "auxclick", "contextmenu"]) document.addEventListener(evento, ajustar, true);
}
