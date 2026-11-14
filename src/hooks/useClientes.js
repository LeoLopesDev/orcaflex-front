import { useCallback, useEffect, useState } from "react";
import { clienteService } from "../services/clienteService";
import { extrairMensagemDeErro } from "../utils/errorMessage";

export function useClientes() {
  const [clientes, setClientes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const recarregar = useCallback(async (filtroNome) => {
    setCarregando(true);
    setErro(null);
    try {
      setClientes(await clienteService.listar(filtroNome));
    } catch (e) {
      setErro(extrairMensagemDeErro(e, "Não foi possível carregar os clientes."));
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  const criar = useCallback(async (form) => {
    const novoCliente = await clienteService.criar(form);
    setClientes((atual) => [...atual, novoCliente].sort((a, b) => a.nome.localeCompare(b.nome)));
    return novoCliente;
  }, []);

  const excluir = useCallback(async (id) => {
    await clienteService.excluir(id);
    setClientes((atual) => atual.filter((c) => c.id !== id));
  }, []);

  return { clientes, carregando, erro, recarregar, criar, excluir };
}
