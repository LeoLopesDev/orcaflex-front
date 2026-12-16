// Store em memória usado só quando VITE_USE_MOCKS=true. Simula o que o
// backend faria, mas sem persistência real — reinicia a cada refresh da
// página. Serve para testar a interface inteira sem subir o orca-pro.

function atraso(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function proximoId(colecao) {
  return colecao.length ? Math.max(...colecao.map((i) => i.id)) + 1 : 1;
}

export const mockStore = {
  usuario: { id: 1, nome: "João Andrade", email: "joao@andradeeletrica.com", empresaId: 1 },

  empresa: {
    id: 1,
    nome: "Andrade Elétrica",
    documento: "12.345.678/0001-90",
    telefone: "(61) 99900-1122",
    email: "contato@andradeeletrica.com",
    endereco: "SHN Q. 2, Bloco A, Brasília - DF",
    logotipoUrl: null,
  },

  clientes: [
    { id: 1, nome: "Marcos Andrade", telefone: "(61) 99811-2233", email: "marcos@email.com" },
    { id: 2, nome: "Condomínio Vila Verde", telefone: "(61) 3345-9090", email: "sindico@vilaverde.com" },
    { id: 3, nome: "Renata Souza", telefone: "(61) 98123-4455", email: "renata.souza@email.com" },
  ],

  servicos: [
    { id: 1, nome: "Troca de disjuntor", descricao: "", preco: 120, unidade: "un" },
    { id: 2, nome: "Instalação de tomada", descricao: "", preco: 80, unidade: "un" },
    { id: 3, nome: "Hora técnica", descricao: "", preco: 95, unidade: "hora" },
  ],

  orcamentos: [
    {
      id: 1,
      empresaId: 1,
      clienteId: 1,
      numero: "0001",
      status: "VISUALIZADO",
      itens: [
        { id: 1, descricao: "Troca de disjuntor", quantidade: 2, precoUnitario: 120, subtotal: 240 },
        { id: 2, descricao: "Instalação de tomada", quantidade: 3, precoUnitario: 80, subtotal: 240 },
      ],
      subtotal: 480,
      desconto: 20,
      total: 460,
      validade: "2026-09-15",
      prazoExecucao: "2 dias úteis",
      condicoesPagamento: "50% de entrada, 50% na conclusão",
      observacoes: "Material incluso.",
      tokenPublico: "mock-token-0001",
      enviadoEm: "2026-09-02T09:20:00",
      visualizadoEm: "2026-09-02T14:03:00",
      respondidoEm: null,
      observacaoRecusa: null,
    },
  ],

  _proximoIdItem: 3,
  _proximoIdOrcamento: 2,

  atraso,
  proximoId,

  calcularTotais(itens, desconto) {
    const subtotal = itens.reduce((soma, item) => soma + item.quantidade * item.precoUnitario, 0);
    const total = Math.max(0, subtotal - (Number(desconto) || 0));
    return { subtotal, total };
  },
};
