/**
 * Espelha ClienteRequest do backend.
 */
export function paraClienteRequestDTO(form) {
  return {
    nome: form.nome,
    telefone: form.telefone || null,
    email: form.email || null,
  };
}

/**
 * O backend já devolve o formato que a UI consome (entidade Cliente
 * serializada diretamente); mantemos o mapeador mesmo assim para que,
 * se um dia a resposta mudar de formato, só este arquivo precise mudar.
 */
export function daClienteResponseDTO(data) {
  return {
    id: data.id,
    nome: data.nome,
    telefone: data.telefone,
    email: data.email,
  };
}
