import { mockStore } from "./mockStore";

function montarItens(itensForm) {
  return itensForm.map((item) => ({
    id: mockStore._proximoIdItem++,
    descricao: item.descricao,
    quantidade: Number(item.quantidade),
    precoUnitario: Number(item.precoUnitario),
    subtotal: Number(item.quantidade) * Number(item.precoUnitario),
  }));
}

export const orcamentoServiceMock = {
  async listar({ status, clienteId } = {}) {
    await mockStore.atraso();
    return mockStore.orcamentos
      .filter((o) => !status || o.status === status)
      .filter((o) => !clienteId || o.clienteId === Number(clienteId))
      .slice()
      .sort((a, b) => b.id - a.id);
  },

  async obter(id) {
    await mockStore.atraso();
    return mockStore.orcamentos.find((o) => o.id === Number(id));
  },

  async criar(form) {
    await mockStore.atraso();
    const itens = montarItens(form.itens);
    const { subtotal, total } = mockStore.calcularTotais(itens, form.desconto);
    const novo = {
      id: mockStore._proximoIdOrcamento++,
      empresaId: mockStore.usuario.empresaId,
      clienteId: Number(form.clienteId),
      numero: String(mockStore.orcamentos.length + 1).padStart(4, "0"),
      status: "RASCUNHO",
      itens,
      subtotal,
      desconto: Number(form.desconto) || 0,
      total,
      validade: form.validade || null,
      prazoExecucao: form.prazoExecucao || null,
      condicoesPagamento: form.condicoesPagamento || null,
      observacoes: form.observacoes || null,
      tokenPublico: `mock-token-${Date.now()}`,
      enviadoEm: null,
      visualizadoEm: null,
      respondidoEm: null,
      observacaoRecusa: null,
    };
    mockStore.orcamentos.push(novo);
    return novo;
  },

  async atualizar(id, form) {
    await mockStore.atraso();
    const idx = mockStore.orcamentos.findIndex((o) => o.id === Number(id));
    const itens = montarItens(form.itens);
    const { subtotal, total } = mockStore.calcularTotais(itens, form.desconto);
    mockStore.orcamentos[idx] = {
      ...mockStore.orcamentos[idx],
      clienteId: Number(form.clienteId),
      itens,
      subtotal,
      desconto: Number(form.desconto) || 0,
      total,
      validade: form.validade || null,
      prazoExecucao: form.prazoExecucao || null,
      condicoesPagamento: form.condicoesPagamento || null,
      observacoes: form.observacoes || null,
    };
    return mockStore.orcamentos[idx];
  },

  async excluir(id) {
    await mockStore.atraso();
    mockStore.orcamentos = mockStore.orcamentos.filter((o) => o.id !== Number(id));
  },

  async duplicar(id) {
    await mockStore.atraso();
    const original = mockStore.orcamentos.find((o) => o.id === Number(id));
    const copia = {
      ...original,
      id: mockStore._proximoIdOrcamento++,
      numero: String(mockStore.orcamentos.length + 1).padStart(4, "0"),
      status: "RASCUNHO",
      tokenPublico: `mock-token-${Date.now()}`,
      enviadoEm: null,
      visualizadoEm: null,
      respondidoEm: null,
      observacaoRecusa: null,
      itens: original.itens.map((i) => ({ ...i, id: mockStore._proximoIdItem++ })),
    };
    mockStore.orcamentos.unshift(copia);
    return copia;
  },

  async enviar(id) {
    await mockStore.atraso();
    const idx = mockStore.orcamentos.findIndex((o) => o.id === Number(id));
    mockStore.orcamentos[idx] = {
      ...mockStore.orcamentos[idx],
      status: "ENVIADO",
      enviadoEm: new Date().toISOString(),
    };
    return mockStore.orcamentos[idx];
  },

  async reabrir(id) {
    await mockStore.atraso();
    const idx = mockStore.orcamentos.findIndex((o) => o.id === Number(id));
    mockStore.orcamentos[idx] = { ...mockStore.orcamentos[idx], status: "RASCUNHO" };
    return mockStore.orcamentos[idx];
  },

  async dashboard() {
    await mockStore.atraso();
    const enviados = mockStore.orcamentos.filter((o) => o.status !== "RASCUNHO");
    const aprovados = mockStore.orcamentos.filter((o) => o.status === "APROVADO");
    const aguardando = mockStore.orcamentos.filter((o) => ["ENVIADO", "VISUALIZADO"].includes(o.status));
    return {
      orcamentosNoPeriodo: mockStore.orcamentos.length,
      valorEnviado: enviados.reduce((s, o) => s + o.total, 0),
      valorAprovado: aprovados.reduce((s, o) => s + o.total, 0),
      aguardandoResposta: aguardando.length,
      taxaAprovacao: enviados.length ? Number(((aprovados.length / enviados.length) * 100).toFixed(1)) : 0,
    };
  },
};
