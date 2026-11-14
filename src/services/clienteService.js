import { httpClient } from "../api/httpClient";
import { ENDPOINTS } from "../api/endpoints";
import { paraClienteRequestDTO, daClienteResponseDTO } from "../dto/clienteDTO";

export const clienteService = {
  async listar(filtroNome) {
    const { data } = await httpClient.get(ENDPOINTS.clientes.base, {
      params: filtroNome ? { nome: filtroNome } : {},
    });
    return data.map(daClienteResponseDTO);
  },

  async obter(id) {
    const { data } = await httpClient.get(ENDPOINTS.clientes.porId(id));
    return daClienteResponseDTO(data);
  },

  async criar(form) {
    const { data } = await httpClient.post(ENDPOINTS.clientes.base, paraClienteRequestDTO(form));
    return daClienteResponseDTO(data);
  },

  async atualizar(id, form) {
    const { data } = await httpClient.put(ENDPOINTS.clientes.porId(id), paraClienteRequestDTO(form));
    return daClienteResponseDTO(data);
  },

  async excluir(id) {
    await httpClient.delete(ENDPOINTS.clientes.porId(id));
  },
};
