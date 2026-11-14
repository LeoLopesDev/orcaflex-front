/**
 * Espelha CadastroRequest do backend (com.orcamentos.auth.CadastroRequest).
 * @param {{ nome: string, email: string, senha: string, nomeEmpresa: string }} form
 */
export function paraCadastroRequestDTO(form) {
  return {
    nome: form.nome,
    email: form.email,
    senha: form.senha,
    nomeEmpresa: form.nomeEmpresa,
  };
}

/**
 * Espelha LoginRequest do backend.
 * @param {{ email: string, senha: string }} form
 */
export function paraLoginRequestDTO(form) {
  return {
    email: form.email,
    senha: form.senha,
  };
}

/**
 * Espelha TokenResponse do backend: { accessToken, usuarioId, empresaId, nome }
 */
export function daTokenResponseDTO(data) {
  return {
    accessToken: data.accessToken,
    usuarioId: data.usuarioId,
    empresaId: data.empresaId,
    nome: data.nome,
  };
}
