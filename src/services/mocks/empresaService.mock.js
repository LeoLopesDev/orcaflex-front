import { mockStore } from "./mockStore";

export const empresaServiceMock = {
  async obter() {
    await mockStore.atraso();
    return { ...mockStore.empresa };
  },

  async atualizar(form) {
    await mockStore.atraso();
    mockStore.empresa = { ...mockStore.empresa, ...form };
    return { ...mockStore.empresa };
  },

  async atualizarLogotipo(logotipoUrl) {
    await mockStore.atraso();
    mockStore.empresa = { ...mockStore.empresa, logotipoUrl };
    return { ...mockStore.empresa };
  },
};
