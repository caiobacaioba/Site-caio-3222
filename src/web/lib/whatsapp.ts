const WHATSAPP = "https://wa.me/5531998879744";

/** Link do WhatsApp do consultório com a mensagem já escrita. A pessoa pode mudar o texto antes de enviar. */
export function whatsappLink(message = "Olá, Caio! Vim pelo seu site, e gostaria de saber sobre horários") {
  return `${WHATSAPP}?text=${encodeURIComponent(message)}`;
}
