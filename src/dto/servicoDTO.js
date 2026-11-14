/**
 * Espelha ServicoRequest do backend.
 */
export function paraServicoRequestDTO(form) {
  return {
    nome: form.nome,
    descricao: form.descricao || null,
    preco: Number(form.preco),
    unidade: form.unidade || null,
  };
}

export function daServicoResponseDTO(data) {
  return {
    id: data.id,
    nome: data.nome,
    descricao: data.descricao,
    preco: data.preco,
    unidade: data.unidade,
  };
}
