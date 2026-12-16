import { httpClient } from "../api/httpClient";
import { ENDPOINTS } from "../api/endpoints";
import { daOrcamentoPublicoResponseDTO, paraRespostaOrcamentoRequestDTO } from "../dto/orcamentoPublicoDTO";

// Serviço à parte porque estas chamadas nunca levam o header de
// Authorization (rota pública, sem login) — mesmo httpClient, contrato
// de dados diferente do lado autenticado.
import { orcamentoPublicoServiceMock } from "./mocks/orcamentoPublicoService.mock";

const orcamentoPublicoServiceReal = {
  async visualizar(token) {
    const { data } = await httpClient.get(ENDPOINTS.publico.orcamento(token));
    return daOrcamentoPublicoResponseDTO(data);
  },

  async responder(token, form) {
    await httpClient.post(ENDPOINTS.publico.resposta(token), paraRespostaOrcamentoRequestDTO(form));
  },
};

export const orcamentoPublicoService = import.meta.env.VITE_USE_MOCKS === "true" ? orcamentoPublicoServiceMock : orcamentoPublicoServiceReal;
