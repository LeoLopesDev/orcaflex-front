import { mockStore } from "./mockStore";

export const servicoServiceMock = {
  async listar(filtroNome) {
    await mockStore.atraso();
    const lista = filtroNome
      ? mockStore.servicos.filter((s) => s.nome.toLowerCase().includes(filtroNome.toLowerCase()))
      : mockStore.servicos;
    return [...lista].sort((a, b) => a.nome.localeCompare(b.nome));
  },

  async criar(form) {
    await mockStore.atraso();
    const novo = {
      id: mockStore.proximoId(mockStore.servicos),
      nome: form.nome,
      descricao: form.descricao,
      preco: Number(form.preco),
      unidade: form.unidade,
    };
    mockStore.servicos.push(novo);
    return novo;
  },

  async atualizar(id, form) {
    await mockStore.atraso();
    const idx = mockStore.servicos.findIndex((s) => s.id === Number(id));
    mockStore.servicos[idx] = { ...mockStore.servicos[idx], ...form, preco: Number(form.preco) };
    return mockStore.servicos[idx];
  },

  async excluir(id) {
    await mockStore.atraso();
    mockStore.servicos = mockStore.servicos.filter((s) => s.id !== Number(id));
  },
};
