import { httpClient } from "../api/httpClient";
import { ENDPOINTS } from "../api/endpoints";
import { paraOrcamentoRequestDTO, daOrcamentoResponseDTO, daDashboardResponseDTO } from "../dto/orcamentoDTO";

import { orcamentoServiceMock } from "./mocks/orcamentoService.mock";

const orcamentoServiceReal = {
  async listar({ status, clienteId } = {}) {
    const { data } = await httpClient.get(ENDPOINTS.orcamentos.base, {
      params: {
        ...(status ? { status } : {}),
        ...(clienteId ? { clienteId } : {}),
      },
    });
    return data.map(daOrcamentoResponseDTO);
  },

  async obter(id) {
    const { data } = await httpClient.get(ENDPOINTS.orcamentos.porId(id));
    return daOrcamentoResponseDTO(data);
  },

  async criar(form) {
    const { data } = await httpClient.post(ENDPOINTS.orcamentos.base, paraOrcamentoRequestDTO(form));
    return daOrcamentoResponseDTO(data);
  },

  async atualizar(id, form) {
    const { data } = await httpClient.put(ENDPOINTS.orcamentos.porId(id), paraOrcamentoRequestDTO(form));
    return daOrcamentoResponseDTO(data);
  },

  async excluir(id) {
    await httpClient.delete(ENDPOINTS.orcamentos.porId(id));
  },

  async duplicar(id) {
    const { data } = await httpClient.post(ENDPOINTS.orcamentos.duplicar(id));
    return daOrcamentoResponseDTO(data);
  },

  async enviar(id) {
    const { data } = await httpClient.post(ENDPOINTS.orcamentos.enviar(id));
    return daOrcamentoResponseDTO(data);
  },

  async reabrir(id) {
    const { data } = await httpClient.post(ENDPOINTS.orcamentos.reabrir(id));
    return daOrcamentoResponseDTO(data);
  },

  async dashboard() {
    const { data } = await httpClient.get(ENDPOINTS.orcamentos.dashboard);
    return daDashboardResponseDTO(data);
  },
};

export const orcamentoService = import.meta.env.VITE_USE_MOCKS === "true" ? orcamentoServiceMock : orcamentoServiceReal;
