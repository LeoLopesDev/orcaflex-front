/**
 * Espelha OrcamentoPublicoResponse do backend — o que o cliente final
 * (sem login) recebe ao abrir o link do orçamento.
 */
export function daOrcamentoPublicoResponseDTO(data) {
  return {
    numero: data.numero,
    status: data.status,
    nomeEmpresa: data.nomeEmpresa,
    logotipoUrl: data.logotipoUrl,
    telefoneEmpresa: data.telefoneEmpresa,
    nomeCliente: data.nomeCliente,
    itens: (data.itens ?? []).map((item) => ({
      descricao: item.descricao,
      quantidade: item.quantidade,
      precoUnitario: item.precoUnitario,
      subtotal: item.subtotal,
    })),
    subtotal: data.subtotal,
    desconto: data.desconto,
    total: data.total,
    validade: data.validade,
    prazoExecucao: data.prazoExecucao,
    condicoesPagamento: data.condicoesPagamento,
    observacoes: data.observacoes,
  };
}

/**
 * Espelha RespostaOrcamentoRequest do backend.
 * @param {{ aprovado: boolean, observacaoRecusa?: string }} form
 */
export function paraRespostaOrcamentoRequestDTO(form) {
  return {
    aprovado: form.aprovado,
    observacaoRecusa: form.observacaoRecusa || null,
  };
}
