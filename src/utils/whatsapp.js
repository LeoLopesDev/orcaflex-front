/**
 * Monta o link wa.me para abrir o WhatsApp (app ou web) já com a mensagem
 * preenchida. Se o cliente tiver telefone cadastrado, abre a conversa
 * direto com ele; se não tiver, abre o seletor de contato do WhatsApp
 * com o texto pronto para colar em qualquer conversa.
 */
export function construirLinkWhatsApp(telefone, mensagem) {
  const texto = encodeURIComponent(mensagem);
  const digitos = (telefone || "").replace(/\D/g, "");

  if (!digitos) {
    return `https://wa.me/?text=${texto}`;
  }

  // Garante o DDI do Brasil (55) na frente, sem duplicar se o número já tiver.
  const comDDI = digitos.startsWith("55") ? digitos : `55${digitos}`;
  return `https://wa.me/${comDDI}?text=${texto}`;
}

/**
 * Texto padrão enviado junto do link público do orçamento.
 */
export function montarMensagemOrcamento({ nomeEmpresa, numero, nomeCliente, total, linkPublico }) {
  const valorFormatado = Number(total ?? 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  const saudacao = nomeCliente ? `Olá, ${nomeCliente}!` : "Olá!";
  return `${saudacao} Aqui é da ${nomeEmpresa}. Segue o orçamento #${numero}, no valor de ${valorFormatado}:\n${linkPublico}`;
}
