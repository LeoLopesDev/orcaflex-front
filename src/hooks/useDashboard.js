import { useCallback, useEffect, useState } from "react";
import { orcamentoService } from "../services/orcamentoService";
import { extrairMensagemDeErro } from "../utils/errorMessage";

export function useDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const recarregar = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      setDashboard(await orcamentoService.dashboard());
    } catch (e) {
      setErro(extrairMensagemDeErro(e, "Não foi possível carregar o dashboard."));
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  return { dashboard, carregando, erro, recarregar };
}
