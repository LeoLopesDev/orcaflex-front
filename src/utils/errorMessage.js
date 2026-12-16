// O backend sempre responde erros no formato { mensagem: string }
// (ver GlobalExceptionHandler / ErroResponse no orcaflex). Esta função
// extrai essa mensagem de forma segura, com um fallback genérico.
export function extrairMensagemDeErro(error, fallback = "Algo deu errado. Tente novamente.") {
  return error?.response?.data?.mensagem ?? fallback;
}
