import { httpClient } from "../api/httpClient";
import { ENDPOINTS } from "../api/endpoints";
import { paraServicoRequestDTO, daServicoResponseDTO } from "../dto/servicoDTO";

import { servicoServiceMock } from "./mocks/servicoService.mock";

const servicoServiceReal = {
  async listar(filtroNome) {
    const { data } = await httpClient.get(ENDPOINTS.servicos.base, {
      params: filtroNome ? { nome: filtroNome } : {},
    });
    return data.map(daServicoResponseDTO);
  },

  async criar(form) {
    const { data } = await httpClient.post(ENDPOINTS.servicos.base, paraServicoRequestDTO(form));
    return daServicoResponseDTO(data);
  },

  async atualizar(id, form) {
    const { data } = await httpClient.put(ENDPOINTS.servicos.porId(id), paraServicoRequestDTO(form));
    return daServicoResponseDTO(data);
  },

  async excluir(id) {
    await httpClient.delete(ENDPOINTS.servicos.porId(id));
  },
};

export const servicoService = import.meta.env.VITE_USE_MOCKS === "true" ? servicoServiceMock : servicoServiceReal;
