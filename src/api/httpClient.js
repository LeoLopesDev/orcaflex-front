import axios from "axios";

const TOKEN_STORAGE_KEY = "orca_pro_token";

export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8081/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Anexa o token JWT em toda requisição autenticada, sem cada service
// precisar saber que ele existe.
httpClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Centraliza o que fazer quando o backend responde 401: o token expirou
// ou é inválido, então limpa a sessão local. Quem decide para onde navegar
// depois disso é o AuthContext (ouvindo este evento), não este arquivo.
httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      window.dispatchEvent(new CustomEvent("orca-pro:sessao-expirada"));
    }
    return Promise.reject(error);
  }
);

export const tokenStorage = {
  salvar: (token) => localStorage.setItem(TOKEN_STORAGE_KEY, token),
  obter: () => localStorage.getItem(TOKEN_STORAGE_KEY),
  limpar: () => localStorage.removeItem(TOKEN_STORAGE_KEY),
};
