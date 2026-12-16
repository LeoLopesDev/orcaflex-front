import { mockStore } from "./mockStore";

export const orcamentoPublicoServiceMock = {
  async visualizar(token) {
    await mockStore.atraso();
    const orcamento = mockStore.orcamentos.find((o) => o.tokenPublico === token);
    if (!orcamento) throw { response: { data: { mensagem: "Orçamento não encontrado." } } };

    if (orcamento.status === "ENVIADO") {
      orcamento.status = "VISUALIZADO";
      orcamento.visualizadoEm = new Date().toISOString();
    }

    const cliente = mockStore.clientes.find((c) => c.id === orcamento.clienteId);

    return {
      numero: orcamento.numero,
      status: orcamento.status,
      nomeEmpresa: mockStore.empresa.nome,
      logotipoUrl: mockStore.empresa.logotipoUrl,
      telefoneEmpresa: mockStore.empresa.telefone,
      nomeCliente: cliente?.nome ?? "Cliente",
      itens: orcamento.itens,
      subtotal: orcamento.subtotal,
      desconto: orcamento.desconto,
      total: orcamento.total,
      validade: orcamento.validade,
      prazoExecucao: orcamento.prazoExecucao,
      condicoesPagamento: orcamento.condicoesPagamento,
      observacoes: orcamento.observacoes,
    };
  },

  async responder(token, form) {
    await mockStore.atraso();
    const orcamento = mockStore.orcamentos.find((o) => o.tokenPublico === token);
    if (!orcamento) throw { response: { data: { mensagem: "Orçamento não encontrado." } } };

    orcamento.status = form.aprovado ? "APROVADO" : "RECUSADO";
    orcamento.respondidoEm = new Date().toISOString();
    orcamento.observacaoRecusa = form.aprovado ? null : form.observacaoRecusa;
  },
};
