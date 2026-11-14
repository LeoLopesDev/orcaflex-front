import { useCallback, useEffect, useState } from "react";
import { orcamentoService } from "../services/orcamentoService";
import { extrairMensagemDeErro } from "../utils/errorMessage";

export function useOrcamentos(filtroInicial = {}) {
  const [orcamentos, setOrcamentos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [filtro, setFiltro] = useState(filtroInicial);

  const recarregar = useCallback(async (novoFiltro = filtro) => {
    setCarregando(true);
    setErro(null);
    try {
      setOrcamentos(await orcamentoService.listar(novoFiltro));
    } catch (e) {
      setErro(extrairMensagemDeErro(e, "Não foi possível carregar os orçamentos."));
    } finally {
      setCarregando(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    recarregar(filtro);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtro.status, filtro.clienteId]);

  const aplicarFiltro = useCallback((novoFiltro) => {
    setFiltro(novoFiltro);
  }, []);

  const duplicar = useCallback(async (id) => {
    const copia = await orcamentoService.duplicar(id);
    setOrcamentos((atual) => [copia, ...atual]);
    return copia;
  }, []);

  return { orcamentos, carregando, erro, filtro, aplicarFiltro, recarregar, duplicar };
}
