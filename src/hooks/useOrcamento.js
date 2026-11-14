import { useCallback, useEffect, useState } from "react";
import { orcamentoService } from "../services/orcamentoService";
import { extrairMensagemDeErro } from "../utils/errorMessage";

// Hook para um único orçamento — usado nas telas de detalhe/edição,
// separado de useOrcamentos (lista) porque o ciclo de vida é diferente.
export function useOrcamento(id) {
  const [orcamento, setOrcamento] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const recarregar = useCallback(async () => {
    if (!id) return;
    setCarregando(true);
    setErro(null);
    try {
      setOrcamento(await orcamentoService.obter(id));
    } catch (e) {
      setErro(extrairMensagemDeErro(e, "Não foi possível carregar o orçamento."));
    } finally {
      setCarregando(false);
    }
  }, [id]);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  const enviar = useCallback(async () => {
    const atualizado = await orcamentoService.enviar(id);
    setOrcamento(atualizado);
    return atualizado;
  }, [id]);

  const reabrir = useCallback(async () => {
    const atualizado = await orcamentoService.reabrir(id);
    setOrcamento(atualizado);
    return atualizado;
  }, [id]);

  return { orcamento, carregando, erro, recarregar, enviar, reabrir };
}
