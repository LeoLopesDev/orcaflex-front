import { mockStore } from "./mockStore";

// Em modo mock, qualquer e-mail/senha entra — o objetivo é testar a
// interface, não a regra de autenticação (essa já está coberta pelos
// testes do backend).
export const authServiceMock = {
  async login(_form) {
    await mockStore.atraso();
    return {
      accessToken: "mock-token",
      usuarioId: mockStore.usuario.id,
      empresaId: mockStore.usuario.empresaId,
      nome: mockStore.usuario.nome,
    };
  },

  async cadastrar(form) {
    await mockStore.atraso();
    mockStore.usuario = { ...mockStore.usuario, nome: form.nome || mockStore.usuario.nome };
    return {
      accessToken: "mock-token",
      usuarioId: mockStore.usuario.id,
      empresaId: mockStore.usuario.empresaId,
      nome: mockStore.usuario.nome,
    };
  },
};
