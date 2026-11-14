import { useCallback, useEffect, useState } from "react";
import { servicoService } from "../services/servicoService";
import { extrairMensagemDeErro } from "../utils/errorMessage";

export function useServicos() {
  const [servicos, setServicos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const recarregar = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      setServicos(await servicoService.listar());
    } catch (e) {
      setErro(extrairMensagemDeErro(e, "Não foi possível carregar os serviços."));
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  const criar = useCallback(async (form) => {
    const novoServico = await servicoService.criar(form);
    setServicos((atual) => [...atual, novoServico].sort((a, b) => a.nome.localeCompare(b.nome)));
    return novoServico;
  }, []);

  const excluir = useCallback(async (id) => {
    await servicoService.excluir(id);
    setServicos((atual) => atual.filter((s) => s.id !== id));
  }, []);

  return { servicos, carregando, erro, recarregar, criar, excluir };
}
