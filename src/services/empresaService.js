import { httpClient } from "../api/httpClient";
import { ENDPOINTS } from "../api/endpoints";
import { paraEmpresaRequestDTO, daEmpresaResponseDTO } from "../dto/empresaDTO";

export const empresaService = {
  async obter() {
    const { data } = await httpClient.get(ENDPOINTS.empresa.base);
    return daEmpresaResponseDTO(data);
  },

  async atualizar(form) {
    const { data } = await httpClient.put(ENDPOINTS.empresa.base, paraEmpresaRequestDTO(form));
    return daEmpresaResponseDTO(data);
  },

  async atualizarLogotipo(logotipoUrl) {
    const { data } = await httpClient.put(ENDPOINTS.empresa.logotipo, { logotipoUrl });
    return daEmpresaResponseDTO(data);
  },
};
