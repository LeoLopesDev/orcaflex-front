/**
 * Espelha EmpresaRequest do backend.
 */
export function paraEmpresaRequestDTO(form) {
  return {
    nome: form.nome,
    documento: form.documento,
    telefone: form.telefone,
    email: form.email,
    endereco: form.endereco,
  };
}

/**
 * Espelha EmpresaResponse do backend.
 */
export function daEmpresaResponseDTO(data) {
  return {
    id: data.id,
    nome: data.nome,
    documento: data.documento,
    telefone: data.telefone,
    email: data.email,
    endereco: data.endereco,
    logotipoUrl: data.logotipoUrl,
  };
}
