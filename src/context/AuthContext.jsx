import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { authService } from "../services/authService";
import { tokenStorage } from "../api/httpClient";

const USUARIO_STORAGE_KEY = "orcaflex_usuario";

const AuthContext = createContext(null);

function lerUsuarioSalvo() {
  try {
    const bruto = localStorage.getItem(USUARIO_STORAGE_KEY);
    return bruto ? JSON.parse(bruto) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(lerUsuarioSalvo);
  const [carregando, setCarregando] = useState(false);

  const persistirSessao = useCallback((tokenResponse) => {
    tokenStorage.salvar(tokenResponse.accessToken);
    const dadosUsuario = {
      usuarioId: tokenResponse.usuarioId,
      empresaId: tokenResponse.empresaId,
      nome: tokenResponse.nome,
    };
    localStorage.setItem(USUARIO_STORAGE_KEY, JSON.stringify(dadosUsuario));
    setUsuario(dadosUsuario);
  }, []);

  const login = useCallback(async (form) => {
    setCarregando(true);
    try {
      const tokenResponse = await authService.login(form);
      persistirSessao(tokenResponse);
    } finally {
      setCarregando(false);
    }
  }, [persistirSessao]);

  const cadastrar = useCallback(async (form) => {
    setCarregando(true);
    try {
      const tokenResponse = await authService.cadastrar(form);
      persistirSessao(tokenResponse);
    } finally {
      setCarregando(false);
    }
  }, [persistirSessao]);

  const logout = useCallback(() => {
    tokenStorage.limpar();
    localStorage.removeItem(USUARIO_STORAGE_KEY);
    setUsuario(null);
  }, []);

  // Reage ao evento disparado pelo httpClient quando um 401 acontece
  // (token expirado/ inválido), sem o interceptor precisar conhecer o React.
  useEffect(() => {
    const aoExpirar = () => {
      localStorage.removeItem(USUARIO_STORAGE_KEY);
      setUsuario(null);
    };
    window.addEventListener("orca-pro:sessao-expirada", aoExpirar);
    return () => window.removeEventListener("orca-pro:sessao-expirada", aoExpirar);
  }, []);

  const value = {
    usuario,
    autenticado: Boolean(usuario) && Boolean(tokenStorage.obter()),
    carregando,
    login,
    cadastrar,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth precisa ser usado dentro de um AuthProvider");
  }
  return context;
}
