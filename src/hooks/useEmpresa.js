import { useCallback, useEffect, useState } from "react";
import { empresaService } from "../services/empresaService";
import { extrairMensagemDeErro } from "../utils/errorMessage";

export function useEmpresa() {
  const [empresa, setEmpresa] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const recarregar = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      setEmpresa(await empresaService.obter());
    } catch (e) {
      setErro(extrairMensagemDeErro(e, "Não foi possível carregar os dados da empresa."));
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  const atualizar = useCallback(async (form) => {
    const atualizado = await empresaService.atualizar(form);
    setEmpresa(atualizado);
    return atualizado;
  }, []);

  return { empresa, carregando, erro, recarregar, atualizar };
}
