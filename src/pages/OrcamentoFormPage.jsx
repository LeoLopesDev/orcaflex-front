import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Plus, Trash2, Send, ArrowLeft } from "lucide-react";
import { useClientes } from "../hooks/useClientes";
import { useServicos } from "../hooks/useServicos";
import { useOrcamento } from "../hooks/useOrcamento";
import { orcamentoService } from "../services/orcamentoService";
import { formatarMoeda } from "../utils/money";
import { extrairMensagemDeErro } from "../utils/errorMessage";

const ITEM_VAZIO = () => ({ chaveLocal: crypto.randomUUID(), descricao: "", quantidade: 1, precoUnitario: 0 });

function formVazio(clienteIdPadrao) {
  return {
    clienteId: clienteIdPadrao ?? "",
    itens: [ITEM_VAZIO()],
    desconto: 0,
    validade: "",
    prazoExecucao: "",
    condicoesPagamento: "",
    observacoes: "",
  };
}

// Mesma fórmula de CalculadoraOrcamentoImpl no backend — só para feedback
// visual imediato no formulário. Quem calcula o valor que efetivamente
// é salvo é sempre o servidor.
function calcularSubtotal(itens) {
  return itens.reduce((soma, item) => soma + Number(item.quantidade || 0) * Number(item.precoUnitario || 0), 0);
}
function calcularTotal(subtotal, desconto) {
  const total = subtotal - (Number(desconto) || 0);
  return total < 0 ? 0 : total;
}

export function OrcamentoFormPage() {
  const { id } = useParams();
  const emEdicao = Boolean(id);
  const navigate = useNavigate();

  const { clientes, criar: criarClienteRapido } = useClientes();
  const { servicos } = useServicos();
  const { orcamento, carregando: carregandoOrcamento } = useOrcamento(emEdicao ? id : null);

  const [form, setForm] = useState(formVazio(clientes[0]?.id));
  const [nomeClienteRapido, setNomeClienteRapido] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState(null);

  // Preenche o formulário quando os dados do orçamento existente chegam
  useEffect(() => {
    if (emEdicao && orcamento) {
      setForm({
        clienteId: orcamento.clienteId,
        itens: orcamento.itens.map((item) => ({
          chaveLocal: crypto.randomUUID(),
          descricao: item.descricao,
          quantidade: item.quantidade,
          precoUnitario: item.precoUnitario,
        })),
        desconto: orcamento.desconto ?? 0,
        validade: orcamento.validade ?? "",
        prazoExecucao: orcamento.prazoExecucao ?? "",
        condicoesPagamento: orcamento.condicoesPagamento ?? "",
        observacoes: orcamento.observacoes ?? "",
      });
    }
  }, [emEdicao, orcamento]);

  useEffect(() => {
    if (!emEdicao && !form.clienteId && clientes.length > 0) {
      setForm((f) => ({ ...f, clienteId: clientes[0].id }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clientes]);

  const subtotal = useMemo(() => calcularSubtotal(form.itens), [form.itens]);
  const total = useMemo(() => calcularTotal(subtotal, form.desconto), [subtotal, form.desconto]);

  const atualizarItem = (chaveLocal, patch) => {
    setForm((f) => ({
      ...f,
      itens: f.itens.map((item) => (item.chaveLocal === chaveLocal ? { ...item, ...patch } : item)),
    }));
  };

  const adicionarItem = () => setForm((f) => ({ ...f, itens: [...f.itens, ITEM_VAZIO()] }));
  const removerItem = (chaveLocal) =>
    setForm((f) => ({ ...f, itens: f.itens.filter((item) => item.chaveLocal !== chaveLocal) }));

  const adicionarClienteRapido = async () => {
    if (!nomeClienteRapido.trim()) return;
    const novoCliente = await criarClienteRapido({ nome: nomeClienteRapido, telefone: "", email: "" });
    setForm((f) => ({ ...f, clienteId: novoCliente.id }));
    setNomeClienteRapido("");
  };

  const salvar = async ({ enviarDepois }) => {
    setErro(null);
    setSalvando(true);
    try {
      const orcamentoSalvo = emEdicao
        ? await orcamentoService.atualizar(id, form)
        : await orcamentoService.criar(form);

      if (enviarDepois) {
        await orcamentoService.enviar(orcamentoSalvo.id);
      }

      navigate(`/orcamentos/${orcamentoSalvo.id}`);
    } catch (e) {
      setErro(extrairMensagemDeErro(e, "Não foi possível salvar o orçamento."));
    } finally {
      setSalvando(false);
    }
  };

  if (emEdicao && carregandoOrcamento) {
    return <p className="text-sm text-fg-subtle">Carregando orçamento...</p>;
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-fg-subtle hover:text-fg">
        <ArrowLeft size={15} />
        Voltar
      </button>

      {erro && <p className="text-sm text-red-400 bg-red-500/10 rounded px-3 py-2">{erro}</p>}

      <div className="bg-surface border border-white/10 rounded p-5 space-y-5">
        <div>
          <label className="block text-sm font-medium text-fg-muted mb-1.5">Cliente</label>
          <select
            value={form.clienteId}
            onChange={(e) => setForm((f) => ({ ...f, clienteId: Number(e.target.value) }))}
            className="w-full border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
          >
            <option value="" disabled>Selecione um cliente</option>
            {clientes.map((c) => (
              <option key={c.id} value={c.id}>{c.nome}</option>
            ))}
          </select>
          <div className="flex gap-2 mt-2 flex-col sm:flex-row">
            <input
              placeholder="Ou cadastre um cliente novo agora"
              value={nomeClienteRapido}
              onChange={(e) => setNomeClienteRapido(e.target.value)}
              className="flex-1 border border-white/15 rounded px-3 py-1.5 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
            />
            <button type="button" onClick={adicionarClienteRapido} className="text-sm px-3 py-1.5 border border-white/15 rounded text-fg-muted hover:border-white/25">
              Adicionar
            </button>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-sm font-medium text-fg-muted">Itens</label>
            <span className="text-xs text-fg-subtle">Selecione do catálogo ou digite livremente</span>
          </div>
          <div className="space-y-2">
            {form.itens.map((item) => (
              <div key={item.chaveLocal} className="border border-white/10 rounded p-2.5 sm:border-0 sm:p-0 sm:flex sm:gap-2 sm:items-center">
                <input
                  list="catalogo-servicos"
                  placeholder="Descrição do serviço"
                  value={item.descricao}
                  onChange={(e) => {
                    const match = servicos.find((s) => s.nome === e.target.value);
                    atualizarItem(item.chaveLocal, {
                      descricao: e.target.value,
                      precoUnitario: match ? match.preco : item.precoUnitario,
                    });
                  }}
                  className="w-full sm:flex-1 border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
                />
                <div className="flex gap-2 items-center mt-2 sm:mt-0">
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.quantidade}
                    onChange={(e) => atualizarItem(item.chaveLocal, { quantidade: e.target.value })}
                    className="w-14 sm:w-16 border border-white/15 rounded px-2 py-2 text-sm text-center bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
                  />
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.precoUnitario}
                    onChange={(e) => atualizarItem(item.chaveLocal, { precoUnitario: e.target.value })}
                    className="w-20 sm:w-24 border border-white/15 rounded px-2 py-2 text-sm text-right bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
                  />
                  <span className="flex-1 sm:flex-none sm:w-24 text-sm text-fg-muted text-right">
                    {formatarMoeda(Number(item.quantidade || 0) * Number(item.precoUnitario || 0))}
                  </span>
                  <button onClick={() => removerItem(item.chaveLocal)} className="text-fg-subtle hover:text-red-400 shrink-0" aria-label="Remover item">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
            <datalist id="catalogo-servicos">
              {servicos.map((s) => <option key={s.id} value={s.nome} />)}
            </datalist>
          </div>
          <button onClick={adicionarItem} className="mt-2 flex items-center gap-1.5 text-sm text-fg-muted font-medium hover:text-fg">
            <Plus size={14} />
            Adicionar item
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-sm font-medium text-fg-muted mb-1.5">Desconto (R$)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.desconto}
              onChange={(e) => setForm((f) => ({ ...f, desconto: e.target.value }))}
              className="w-full border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-fg-muted mb-1.5">Validade</label>
            <input
              type="date"
              value={form.validade}
              onChange={(e) => setForm((f) => ({ ...f, validade: e.target.value }))}
              className="w-full border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-fg-muted mb-1.5">Prazo de execução</label>
            <input
              placeholder="Ex: 2 dias úteis"
              value={form.prazoExecucao}
              onChange={(e) => setForm((f) => ({ ...f, prazoExecucao: e.target.value }))}
              className="w-full border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-fg-muted mb-1.5">Condições de pagamento</label>
          <input
            placeholder="Ex: 50% de entrada, 50% na conclusão"
            value={form.condicoesPagamento}
            onChange={(e) => setForm((f) => ({ ...f, condicoesPagamento: e.target.value }))}
            className="w-full border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-fg-muted mb-1.5">Observações</label>
          <textarea
            rows={2}
            value={form.observacoes}
            onChange={(e) => setForm((f) => ({ ...f, observacoes: e.target.value }))}
            className="w-full border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
          />
        </div>

        <div className="border-t border-white/10 pt-4 flex items-center justify-between">
          <div className="text-sm text-fg-subtle">
            Subtotal {formatarMoeda(subtotal)} · Desconto {formatarMoeda(Number(form.desconto) || 0)}
          </div>
          <div className="text-lg font-semibold">Total {formatarMoeda(total)}</div>
        </div>
      </div>

      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
        <button onClick={() => navigate(-1)} className="text-sm px-4 py-2 text-fg-muted hover:text-fg">
          Cancelar
        </button>
        <button
          onClick={() => salvar({ enviarDepois: false })}
          disabled={salvando || !form.clienteId}
          className="text-sm px-4 py-2 border border-white/15 rounded font-medium text-fg-muted hover:border-white/25 disabled:opacity-60"
        >
          Salvar rascunho
        </button>
        <button
          onClick={() => salvar({ enviarDepois: true })}
          disabled={salvando || !form.clienteId}
          className="flex items-center justify-center gap-1.5 text-sm px-4 py-2 bg-brand text-white rounded font-medium hover:bg-brand-hover disabled:opacity-60"
        >
          <Send size={14} />
          {salvando ? "Salvando..." : "Salvar e enviar"}
        </button>
      </div>
    </div>
  );
}
