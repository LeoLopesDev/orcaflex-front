import { httpClient } from "../api/httpClient";
import { ENDPOINTS } from "../api/endpoints";
import { paraCadastroRequestDTO, paraLoginRequestDTO, daTokenResponseDTO } from "../dto/authDTO";

export const authService = {
  async cadastrar(form) {
    const { data } = await httpClient.post(ENDPOINTS.auth.cadastro, paraCadastroRequestDTO(form));
    return daTokenResponseDTO(data);
  },

  async login(form) {
    const { data } = await httpClient.post(ENDPOINTS.auth.login, paraLoginRequestDTO(form));
    return daTokenResponseDTO(data);
  },
};
