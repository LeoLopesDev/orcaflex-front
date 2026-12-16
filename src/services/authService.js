import { httpClient } from "../api/httpClient";
import { ENDPOINTS } from "../api/endpoints";
import { paraCadastroRequestDTO, paraLoginRequestDTO, daTokenResponseDTO } from "../dto/authDTO";
import { authServiceMock } from "./mocks/authService.mock";

const authServiceReal = {
  async cadastrar(form) {
    const { data } = await httpClient.post(ENDPOINTS.auth.cadastro, paraCadastroRequestDTO(form));
    return daTokenResponseDTO(data);
  },

  async login(form) {
    const { data } = await httpClient.post(ENDPOINTS.auth.login, paraLoginRequestDTO(form));
    return daTokenResponseDTO(data);
  },
};

export const authService = import.meta.env.VITE_USE_MOCKS === "true" ? authServiceMock : authServiceReal;
