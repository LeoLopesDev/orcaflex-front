import { useMemo } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, Send, Eye } from "lucide-react";
import { useOrcamento } from "../hooks/useOrcamento";
import { useClientes } from "../hooks/useClientes";
import { StatusBadge } from "../components/StatusBadge";
import { formatarMoeda } from "../utils/money";
import { extrairMensagemDeErro } from "../utils/errorMessage";
import { useState } from "react";

export function OrcamentoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orcamento, carregando, erro, enviar, reabrir } = useOrcamento(id);
  const { clientes } = useClientes();
  const [erroAcao, setErroAcao] = useState(null);
  const [executando, setExecutando] = useState(false);

  const nomeCliente = useMemo(
    () => clientes.find((c) => c.id === orcamento?.clienteId)?.nome ?? "Cliente",
    [clientes, orcamento]
  );

  const executarAcao = async (acao) => {
    setErroAcao(null);
    setExecutando(true);
    try {
      await acao();
    } catch (e) {
      setErroAcao(extrairMensagemDeErro(e, "Não foi possível concluir a ação."));
    } finally {
      setExecutando(false);
    }
  };

  if (carregando) return <p className="text-sm text-stone-400">Carregando...</p>;
  if (erro) return <p className="text-sm text-red-600 bg-red-50 rounded px-3 py-2">{erro}</p>;
  if (!orcamento) return null;

  const linkPublico = `${window.location.origin}/orcamento/${orcamento.tokenPublico}`;

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate("/orcamentos")} className="flex items-center gap-1.5 text-sm text-stone-500 hover:text-stone-800">
          <ArrowLeft size={15} />
          Voltar
        </button>
        <StatusBadge status={orcamento.status} />
      </div>

      {erroAcao && <p className="text-sm text-red-600 bg-red-50 rounded px-3 py-2">{erroAcao}</p>}

      <div className="bg-white border border-stone-200 rounded p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-stone-400 font-mono">Orçamento #{orcamento.numero}</p>
            <h2 className="text-lg font-semibold">{nomeCliente}</h2>
          </div>
          <div className="text-right">
            <p className="text-xs text-stone-400">Total</p>
            <p className="text-xl font-semibold">{formatarMoeda(orcamento.total)}</p>
          </div>
        </div>

        <div className="divide-y divide-stone-100 border-t border-stone-100">
          {orcamento.itens.map((item) => (
            <div key={item.id} className="flex items-center justify-between py-2 text-sm">
              <span>{item.descricao}</span>
              <span className="text-stone-500">
                {item.quantidade} × {formatarMoeda(item.precoUnitario)} = {formatarMoeda(item.subtotal)}
              </span>
            </div>
          ))}
        </div>

        <div className="text-sm text-stone-500 mt-3">
          Subtotal {formatarMoeda(orcamento.subtotal)} · Desconto {formatarMoeda(orcamento.desconto)}
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
          <div>
            <p className="text-stone-400 text-xs">Validade</p>
            <p>{orcamento.validade || "—"}</p>
          </div>
          <div>
            <p className="text-stone-400 text-xs">Prazo de execução</p>
            <p>{orcamento.prazoExecucao || "—"}</p>
          </div>
          <div className="col-span-2">
            <p className="text-stone-400 text-xs">Condições de pagamento</p>
            <p>{orcamento.condicoesPagamento || "—"}</p>
          </div>
          {orcamento.observacoes && (
            <div className="col-span-2">
              <p className="text-stone-400 text-xs">Observações</p>
              <p>{orcamento.observacoes}</p>
            </div>
          )}
          {orcamento.status === "RECUSADO" && orcamento.observacaoRecusa && (
            <div className="col-span-2 bg-red-50 text-red-700 text-sm rounded p-3">
              Motivo da recusa: {orcamento.observacaoRecusa}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {orcamento.status === "RASCUNHO" && (
          <>
            <Link to={`/orcamentos/${orcamento.id}/editar`} className="text-sm px-4 py-2 border border-stone-300 rounded font-medium text-stone-700 hover:border-stone-400">
              Editar
            </Link>
            <button
              onClick={() => executarAcao(enviar)}
              disabled={executando}
              className="flex items-center gap-1.5 text-sm px-4 py-2 bg-stone-900 text-white rounded font-medium hover:bg-stone-800 disabled:opacity-60"
            >
              <Send size={14} />
              Enviar ao cliente
            </button>
          </>
        )}
        {["ENVIADO", "VISUALIZADO"].includes(orcamento.status) && (
          <>
            <button
              onClick={() => executarAcao(reabrir)}
              disabled={executando}
              className="text-sm px-4 py-2 border border-stone-300 rounded font-medium text-stone-700 hover:border-stone-400 disabled:opacity-60"
            >
              Voltar para rascunho
            </button>
            <a
              href={linkPublico}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-sm px-4 py-2 bg-stone-900 text-white rounded font-medium hover:bg-stone-800"
            >
              <Eye size={14} />
              Ver como o cliente vê
            </a>
          </>
        )}
        {["APROVADO", "RECUSADO"].includes(orcamento.status) && (
          <a
            href={linkPublico}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-sm px-4 py-2 border border-stone-300 rounded font-medium text-stone-700 hover:border-stone-400"
          >
            <Eye size={14} />
            Ver página do cliente
          </a>
        )}
      </div>

      <div className="bg-white border border-stone-200 rounded p-5">
        <h3 className="text-sm font-semibold mb-3">Histórico</h3>
        <div className="space-y-2 text-sm">
          <LinhaHistorico rotulo="Criado" />
          {orcamento.enviadoEm && <LinhaHistorico rotulo="Enviado" data={orcamento.enviadoEm} />}
          {orcamento.visualizadoEm && <LinhaHistorico rotulo="Visualizado pelo cliente" data={orcamento.visualizadoEm} />}
          {orcamento.respondidoEm && (
            <LinhaHistorico
              rotulo={orcamento.status === "APROVADO" ? "Aprovado pelo cliente" : "Recusado pelo cliente"}
              data={orcamento.respondidoEm}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function LinhaHistorico({ rotulo, data }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-1.5 h-1.5 rounded-full bg-stone-400" />
      <span className="flex-1">{rotulo}</span>
      {data && <span className="text-stone-400 text-xs">{new Date(data).toLocaleString("pt-BR")}</span>}
    </div>
  );
}
