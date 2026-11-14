/**
 * Espelha ItemOrcamentoRequest do backend.
 * @param {{ descricao: string, quantidade: number|string, precoUnitario: number|string }} item
 */
function paraItemRequestDTO(item) {
  return {
    descricao: item.descricao,
    quantidade: Number(item.quantidade),
    precoUnitario: Number(item.precoUnitario),
  };
}

/**
 * Espelha OrcamentoRequest do backend (com.orcamentos.orcamento.OrcamentoRequest).
 * Esta é a única função que sabe montar o payload de criação/edição —
 * o formulário nunca monta esse JSON na mão.
 *
 * @param {{
 *   clienteId: number|string,
 *   itens: Array<{descricao:string, quantidade:number|string, precoUnitario:number|string}>,
 *   desconto: number|string,
 *   validade: string|null,
 *   prazoExecucao: string,
 *   condicoesPagamento: string,
 *   observacoes: string,
 * }} form
 */
export function paraOrcamentoRequestDTO(form) {
  return {
    clienteId: Number(form.clienteId),
    itens: form.itens.map(paraItemRequestDTO),
    desconto: Number(form.desconto) || 0,
    validade: form.validade || null,
    prazoExecucao: form.prazoExecucao || null,
    condicoesPagamento: form.condicoesPagamento || null,
    observacoes: form.observacoes || null,
  };
}

/**
 * Espelha a entidade Orcamento serializada pelo backend, incluindo os
 * itens (ItemOrcamento) e os timestamps de cada evento do status.
 */
export function daOrcamentoResponseDTO(data) {
  return {
    id: data.id,
    empresaId: data.empresaId,
    clienteId: data.clienteId,
    numero: data.numero,
    status: data.status,
    itens: (data.itens ?? []).map((item) => ({
      id: item.id,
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
    tokenPublico: data.tokenPublico,
    enviadoEm: data.enviadoEm,
    visualizadoEm: data.visualizadoEm,
    respondidoEm: data.respondidoEm,
    observacaoRecusa: data.observacaoRecusa,
  };
}

/**
 * Espelha DashboardResponse do backend.
 */
export function daDashboardResponseDTO(data) {
  return {
    orcamentosNoPeriodo: data.orcamentosNoPeriodo,
    valorEnviado: data.valorEnviado,
    valorAprovado: data.valorAprovado,
    aguardandoResposta: data.aguardandoResposta,
    taxaAprovacao: data.taxaAprovacao,
  };
}
