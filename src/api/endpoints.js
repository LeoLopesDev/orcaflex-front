// Único lugar que conhece os caminhos reais da API. Se uma rota do backend
// mudar, o ajuste é feito aqui — nenhum componente ou hook referencia uma
// URL diretamente.
export const ENDPOINTS = {
  auth: {
    cadastro: "/auth/cadastro",
    login: "/auth/login",
  },
  empresa: {
    base: "/empresa",
    logotipo: "/empresa/logotipo",
  },
  clientes: {
    base: "/clientes",
    porId: (id) => `/clientes/${id}`,
  },
  servicos: {
    base: "/servicos",
    porId: (id) => `/servicos/${id}`,
  },
  orcamentos: {
    base: "/orcamentos",
    porId: (id) => `/orcamentos/${id}`,
    enviar: (id) => `/orcamentos/${id}/enviar`,
    reabrir: (id) => `/orcamentos/${id}/reabrir`,
    duplicar: (id) => `/orcamentos/${id}/duplicar`,
    dashboard: "/orcamentos/dashboard",
  },
  publico: {
    orcamento: (token) => `/publico/orcamentos/${token}`,
    resposta: (token) => `/publico/orcamentos/${token}/resposta`,
  },
};
