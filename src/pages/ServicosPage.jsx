import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useServicos } from "../hooks/useServicos";
import { formatarMoeda } from "../utils/money";
import { extrairMensagemDeErro } from "../utils/errorMessage";

const FORM_VAZIO = { nome: "", preco: "", unidade: "un", descricao: "" };

export function ServicosPage() {
  const { servicos, carregando, erro, criar, excluir } = useServicos();
  const [mostrarForm, setMostrarForm] = useState(false);
  const [form, setForm] = useState(FORM_VAZIO);
  const [erroForm, setErroForm] = useState(null);
  const [salvando, setSalvando] = useState(false);

  const atualizarCampo = (campo) => (e) => setForm((f) => ({ ...f, [campo]: e.target.value }));

  const aoSubmeter = async (e) => {
    e.preventDefault();
    setErroForm(null);
    setSalvando(true);
    try {
      await criar(form);
      setForm(FORM_VAZIO);
      setMostrarForm(false);
    } catch (e2) {
      setErroForm(extrairMensagemDeErro(e2, "Não foi possível salvar o serviço."));
    } finally {
      setSalvando(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-fg-subtle">Catálogo usado para preencher orçamentos mais rápido</p>
        <button
          onClick={() => setMostrarForm((s) => !s)}
          className="flex items-center gap-1.5 bg-brand text-white text-sm font-medium px-3.5 py-2 rounded hover:bg-brand-hover"
        >
          <Plus size={15} />
          Novo serviço
        </button>
      </div>

      {erro && <p className="text-sm text-red-400 bg-red-500/10 rounded px-3 py-2">{erro}</p>}

      {mostrarForm && (
        <form onSubmit={aoSubmeter} className="bg-surface border border-white/10 rounded p-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {erroForm && <p className="col-span-2 sm:col-span-4 text-sm text-red-400">{erroForm}</p>}
          <input
            placeholder="Nome do serviço"
            value={form.nome}
            onChange={atualizarCampo("nome")}
            required
            className="col-span-2 border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
          />
          <input
            placeholder="Preço"
            type="number"
            step="0.01"
            value={form.preco}
            onChange={atualizarCampo("preco")}
            required
            className="border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
          />
          <select
            value={form.unidade}
            onChange={atualizarCampo("unidade")}
            className="border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
          >
            <option value="un">un</option>
            <option value="hora">hora</option>
            <option value="m2">m²</option>
            <option value="visita">visita</option>
          </select>
          <div className="col-span-2 sm:col-span-4 flex justify-end gap-2">
            <button type="button" onClick={() => setMostrarForm(false)} className="text-sm px-3 py-1.5 text-fg-muted hover:text-fg">
              Cancelar
            </button>
            <button type="submit" disabled={salvando} className="text-sm px-3.5 py-1.5 bg-brand text-white rounded font-medium disabled:opacity-60">
              {salvando ? "Salvando..." : "Salvar serviço"}
            </button>
          </div>
        </form>
      )}

      <div className="bg-surface border border-white/10 rounded divide-y divide-white/5">
        {carregando && <p className="px-4 py-6 text-sm text-fg-subtle">Carregando...</p>}
        {!carregando && servicos.length === 0 && <p className="px-4 py-6 text-sm text-fg-subtle">Nenhum serviço ainda.</p>}
        {servicos.map((s) => (
          <div key={s.id} className="px-4 py-3 flex items-center justify-between">
            <p className="text-sm font-medium">{s.nome}</p>
            <div className="flex items-center gap-4">
              <span className="text-sm text-fg-muted">{formatarMoeda(s.preco)} / {s.unidade}</span>
              <button onClick={() => excluir(s.id)} className="text-fg-subtle hover:text-red-400" aria-label="Excluir serviço">
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
