import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Building2, Check, X, ArrowLeft } from "lucide-react";
import { orcamentoPublicoService } from "../services/orcamentoPublicoService";
import { StatusBadge } from "../components/StatusBadge";
import { formatarMoeda } from "../utils/money";
import { extrairMensagemDeErro } from "../utils/errorMessage";

export function OrcamentoPublicoPage() {
  const { token } = useParams();
  const [orcamento, setOrcamento] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [declinando, setDeclinando] = useState(false);
  const [observacao, setObservacao] = useState("");
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    let ativo = true;
    (async () => {
      try {
        const dados = await orcamentoPublicoService.visualizar(token);
        if (ativo) setOrcamento(dados);
      } catch (e) {
        if (ativo) setErro(extrairMensagemDeErro(e, "Este orçamento não foi encontrado ou o link expirou."));
      } finally {
        if (ativo) setCarregando(false);
      }
    })();
    return () => { ativo = false; };
  }, [token]);

  const responder = async (aprovado) => {
    setEnviando(true);
    setErro(null);
    try {
      await orcamentoPublicoService.responder(token, { aprovado, observacaoRecusa: observacao });
      setOrcamento((atual) => ({ ...atual, status: aprovado ? "APROVADO" : "RECUSADO" }));
    } catch (e) {
      setErro(extrairMensagemDeErro(e, "Não foi possível registrar sua resposta."));
    } finally {
      setEnviando(false);
    }
  };

  if (carregando) {
    return (
      <div className="min-h-screen bg-ink flex items-center justify-center">
        <p className="text-sm text-fg-subtle">Carregando orçamento...</p>
      </div>
    );
  }

  if (erro && !orcamento) {
    return (
      <div className="min-h-screen bg-ink flex items-center justify-center p-6">
        <p className="text-sm text-fg-subtle text-center">{erro}</p>
      </div>
    );
  }

  const decidido = ["APROVADO", "RECUSADO"].includes(orcamento.status);

  return (
    <div className="min-h-screen bg-ink flex justify-center py-8 px-4">
      <div className="w-full max-w-md">
        <div className="bg-surface border border-white/10 rounded overflow-hidden">
          <div className="p-5 border-b border-white/5">
            <div className="w-9 h-9 rounded bg-brand flex items-center justify-center mb-3">
              <Building2 size={16} className="text-white" />
            </div>
            <h1 className="text-base font-semibold">{orcamento.nomeEmpresa}</h1>
            <p className="text-xs text-fg-subtle">{orcamento.telefoneEmpresa}</p>
          </div>

          <div className="p-5 border-b border-white/5 flex items-center justify-between">
            <div>
              <p className="text-xs text-fg-subtle font-mono">Orçamento #{orcamento.numero}</p>
              <p className="text-sm text-fg-muted">Para {orcamento.nomeCliente}</p>
            </div>
            <StatusBadge status={orcamento.status} />
          </div>

          <div className="p-5 border-b border-white/5 space-y-2">
            {orcamento.itens.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <span>{item.descricao}</span>
                <span className="text-fg-subtle">{item.quantidade} × {formatarMoeda(item.precoUnitario)}</span>
              </div>
            ))}
            <div className="pt-2 mt-2 border-t border-white/5 text-sm text-fg-subtle">
              Subtotal {formatarMoeda(orcamento.subtotal)} · Desconto {formatarMoeda(orcamento.desconto)}
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-sm font-medium">Total</span>
              <span className="text-xl font-semibold">{formatarMoeda(orcamento.total)}</span>
            </div>
          </div>

          <div className="p-5 border-b border-white/5 text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-fg-subtle">Validade</span>
              <span>{orcamento.validade || "—"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-fg-subtle">Prazo de execução</span>
              <span>{orcamento.prazoExecucao || "—"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-fg-subtle">Pagamento</span>
              <span>{orcamento.condicoesPagamento || "—"}</span>
            </div>
            {orcamento.observacoes && <p className="text-fg-subtle pt-1">{orcamento.observacoes}</p>}
          </div>

          <div className="p-5">
            {erro && <p className="text-sm text-red-400 bg-red-500/10 rounded px-3 py-2 mb-3">{erro}</p>}

            {decidido ? (
              <p className={`text-sm font-medium ${orcamento.status === "APROVADO" ? "text-emerald-400" : "text-red-400"}`}>
                {orcamento.status === "APROVADO"
                  ? "Você aprovou este orçamento. O prestador foi notificado."
                  : "Você recusou este orçamento. O prestador foi notificado."}
              </p>
            ) : declinando ? (
              <div className="space-y-2">
                <label className="block text-sm text-fg-muted">Motivo da recusa (opcional)</label>
                <textarea
                  rows={2}
                  value={observacao}
                  onChange={(e) => setObservacao(e.target.value)}
                  className="w-full border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
                />
                <div className="flex gap-2">
                  <button onClick={() => setDeclinando(false)} className="flex-1 flex items-center justify-center gap-1.5 text-sm px-4 py-2 border border-white/15 rounded font-medium text-fg-muted">
                    <ArrowLeft size={14} />
                    Voltar
                  </button>
                  <button
                    onClick={() => responder(false)}
                    disabled={enviando}
                    className="flex-1 text-sm px-4 py-2 bg-red-600 text-white rounded font-medium hover:bg-red-700 disabled:opacity-60"
                  >
                    {enviando ? "Enviando..." : "Confirmar recusa"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => setDeclinando(true)}
                  disabled={enviando}
                  className="flex-1 flex items-center justify-center gap-1.5 text-sm px-4 py-2.5 border border-white/15 rounded font-medium text-fg-muted hover:border-white/25"
                >
                  <X size={15} />
                  Recusar
                </button>
                <button
                  onClick={() => responder(true)}
                  disabled={enviando}
                  className="flex-1 flex items-center justify-center gap-1.5 text-sm px-4 py-2.5 bg-emerald-600 text-white rounded font-medium hover:bg-emerald-700 disabled:opacity-60"
                >
                  <Check size={15} />
                  {enviando ? "Enviando..." : "Aprovar"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
