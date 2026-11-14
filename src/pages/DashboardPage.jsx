import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { useDashboard } from "../hooks/useDashboard";
import { useOrcamentos } from "../hooks/useOrcamentos";
import { useClientes } from "../hooks/useClientes";
import { StatusBadge } from "../components/StatusBadge";
import { formatarMoeda } from "../utils/money";

export function DashboardPage() {
  const navigate = useNavigate();
  const { dashboard, carregando: carregandoDashboard, erro: erroDashboard } = useDashboard();
  const { orcamentos, carregando: carregandoLista } = useOrcamentos();
  const { clientes } = useClientes();

  // O backend não embute o nome do cliente na resposta do orçamento
  // (evita N+1 no servidor) — o front resolve isso cruzando com a lista
  // de clientes já carregada, em vez de uma chamada extra por linha.
  const nomePorClienteId = useMemo(
    () => Object.fromEntries(clientes.map((c) => [c.id, c.nome])),
    [clientes]
  );

  const metricas = dashboard && [
    { label: "Orçamentos no período", value: dashboard.orcamentosNoPeriodo },
    { label: "Valor enviado", value: formatarMoeda(dashboard.valorEnviado) },
    { label: "Valor aprovado", value: formatarMoeda(dashboard.valorAprovado) },
    { label: "Aguardando resposta", value: dashboard.aguardandoResposta },
    { label: "Taxa de aprovação", value: `${dashboard.taxaAprovacao}%` },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-stone-500">Visão geral dos seus orçamentos</p>
        <button
          onClick={() => navigate("/orcamentos/novo")}
          className="flex items-center gap-1.5 bg-stone-900 text-white text-sm font-medium px-3.5 py-2 rounded hover:bg-stone-800"
        >
          <Plus size={15} />
          Novo orçamento
        </button>
      </div>

      {erroDashboard && <p className="text-sm text-red-600 bg-red-50 rounded px-3 py-2">{erroDashboard}</p>}

      {carregandoDashboard ? (
        <p className="text-sm text-stone-400">Carregando métricas...</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {metricas.map((m) => (
            <div key={m.label} className="bg-white border border-stone-200 rounded p-4">
              <p className="text-xs text-stone-500 mb-1">{m.label}</p>
              <p className="text-xl font-semibold">{m.value}</p>
            </div>
          ))}
        </div>
      )}

      <div className="bg-white border border-stone-200 rounded">
        <div className="px-4 py-3 border-b border-stone-200">
          <h2 className="text-sm font-semibold">Orçamentos recentes</h2>
        </div>
        <div className="divide-y divide-stone-100">
          {carregandoLista && <p className="px-4 py-6 text-sm text-stone-400">Carregando...</p>}
          {!carregandoLista && orcamentos.length === 0 && (
            <p className="px-4 py-6 text-sm text-stone-400">Nenhum orçamento ainda.</p>
          )}
          {orcamentos.slice(0, 5).map((o) => (
            <button
              key={o.id}
              onClick={() => navigate(`/orcamentos/${o.id}`)}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-stone-50 text-left"
            >
              <span className="font-mono text-xs text-stone-400 w-12 shrink-0">#{o.numero}</span>
              <span className="flex-1 text-sm font-medium truncate px-2">
                {nomePorClienteId[o.clienteId] ?? "Cliente"}
              </span>
              <span className="text-sm text-stone-600 mr-4">{formatarMoeda(o.total)}</span>
              <StatusBadge status={o.status} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
