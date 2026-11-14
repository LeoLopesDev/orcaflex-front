import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Copy } from "lucide-react";
import { useOrcamentos } from "../hooks/useOrcamentos";
import { useClientes } from "../hooks/useClientes";
import { StatusBadge } from "../components/StatusBadge";
import { STATUS_ORCAMENTO } from "../constants/statusOrcamento";
import { formatarMoeda } from "../utils/money";

export function OrcamentosListPage() {
  const navigate = useNavigate();
  const { orcamentos, carregando, erro, filtro, aplicarFiltro, duplicar } = useOrcamentos();
  const { clientes } = useClientes();

  const nomePorClienteId = useMemo(
    () => Object.fromEntries(clientes.map((c) => [c.id, c.nome])),
    [clientes]
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => aplicarFiltro({})}
            className={`text-xs font-medium px-2.5 py-1.5 rounded ${
              !filtro.status ? "bg-stone-900 text-white" : "bg-white border border-stone-200 text-stone-600 hover:border-stone-300"
            }`}
          >
            Todos
          </button>
          {Object.keys(STATUS_ORCAMENTO).map((status) => (
            <button
              key={status}
              onClick={() => aplicarFiltro({ status })}
              className={`text-xs font-medium px-2.5 py-1.5 rounded ${
                filtro.status === status ? "bg-stone-900 text-white" : "bg-white border border-stone-200 text-stone-600 hover:border-stone-300"
              }`}
            >
              {STATUS_ORCAMENTO[status].label}
            </button>
          ))}
        </div>
        <button
          onClick={() => navigate("/orcamentos/novo")}
          className="flex items-center gap-1.5 bg-stone-900 text-white text-sm font-medium px-3.5 py-2 rounded hover:bg-stone-800"
        >
          <Plus size={15} />
          Novo orçamento
        </button>
      </div>

      {erro && <p className="text-sm text-red-600 bg-red-50 rounded px-3 py-2">{erro}</p>}

      <div className="bg-white border border-stone-200 rounded divide-y divide-stone-100">
        {carregando && <p className="px-4 py-8 text-sm text-stone-400 text-center">Carregando...</p>}
        {!carregando && orcamentos.length === 0 && (
          <p className="px-4 py-8 text-sm text-stone-400 text-center">Nenhum orçamento neste filtro.</p>
        )}
        {orcamentos.map((o) => (
          <div key={o.id} className="flex items-center">
            <button
              onClick={() => navigate(`/orcamentos/${o.id}`)}
              className="flex-1 min-w-0 flex items-center justify-between px-4 py-3 hover:bg-stone-50 text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs text-stone-400 w-12 shrink-0">#{o.numero}</span>
                <span className="text-sm font-medium truncate">{nomePorClienteId[o.clienteId] ?? "Cliente"}</span>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className="text-sm text-stone-600">{formatarMoeda(o.total)}</span>
                <StatusBadge status={o.status} />
              </div>
            </button>
            <button
              onClick={() => duplicar(o.id)}
              className="px-3 text-stone-400 hover:text-stone-700"
              aria-label="Duplicar orçamento"
              title="Duplicar"
            >
              <Copy size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
