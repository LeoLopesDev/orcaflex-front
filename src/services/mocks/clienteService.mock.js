import { mockStore } from "./mockStore";

export const clienteServiceMock = {
  async listar(filtroNome) {
    await mockStore.atraso();
    const lista = filtroNome
      ? mockStore.clientes.filter((c) => c.nome.toLowerCase().includes(filtroNome.toLowerCase()))
      : mockStore.clientes;
    return [...lista].sort((a, b) => a.nome.localeCompare(b.nome));
  },

  async obter(id) {
    await mockStore.atraso();
    return mockStore.clientes.find((c) => c.id === Number(id));
  },

  async criar(form) {
    await mockStore.atraso();
    const novo = { id: mockStore.proximoId(mockStore.clientes), nome: form.nome, telefone: form.telefone, email: form.email };
    mockStore.clientes.push(novo);
    return novo;
  },

  async atualizar(id, form) {
    await mockStore.atraso();
    const idx = mockStore.clientes.findIndex((c) => c.id === Number(id));
    mockStore.clientes[idx] = { ...mockStore.clientes[idx], ...form };
    return mockStore.clientes[idx];
  },

  async excluir(id) {
    await mockStore.atraso();
    mockStore.clientes = mockStore.clientes.filter((c) => c.id !== Number(id));
  },
};
