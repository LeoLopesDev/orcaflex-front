import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useClientes } from "../hooks/useClientes";
import { extrairMensagemDeErro } from "../utils/errorMessage";

const FORM_VAZIO = { nome: "", telefone: "", email: "" };

export function ClientesPage() {
  const { clientes, carregando, erro, criar, excluir } = useClientes();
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
      setErroForm(extrairMensagemDeErro(e2, "Não foi possível salvar o cliente."));
    } finally {
      setSalvando(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-fg-subtle">{clientes.length} clientes cadastrados</p>
        <button
          onClick={() => setMostrarForm((s) => !s)}
          className="flex items-center gap-1.5 bg-brand text-white text-sm font-medium px-3.5 py-2 rounded hover:bg-brand-hover"
        >
          <Plus size={15} />
          Novo cliente
        </button>
      </div>

      {erro && <p className="text-sm text-red-400 bg-red-500/10 rounded px-3 py-2">{erro}</p>}

      {mostrarForm && (
        <form onSubmit={aoSubmeter} className="bg-surface border border-white/10 rounded p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {erroForm && <p className="col-span-1 sm:col-span-3 text-sm text-red-400">{erroForm}</p>}
          <input
            placeholder="Nome"
            value={form.nome}
            onChange={atualizarCampo("nome")}
            required
            className="border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
          />
          <input
            placeholder="Telefone"
            value={form.telefone}
            onChange={atualizarCampo("telefone")}
            className="border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
          />
          <input
            placeholder="E-mail"
            value={form.email}
            onChange={atualizarCampo("email")}
            className="border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
          />
          <div className="col-span-1 sm:col-span-3 flex justify-end gap-2">
            <button type="button" onClick={() => setMostrarForm(false)} className="text-sm px-3 py-1.5 text-fg-muted hover:text-fg">
              Cancelar
            </button>
            <button type="submit" disabled={salvando} className="text-sm px-3.5 py-1.5 bg-brand text-white rounded font-medium disabled:opacity-60">
              {salvando ? "Salvando..." : "Salvar cliente"}
            </button>
          </div>
        </form>
      )}

      <div className="bg-surface border border-white/10 rounded divide-y divide-white/5">
        {carregando && <p className="px-4 py-6 text-sm text-fg-subtle">Carregando...</p>}
        {!carregando && clientes.length === 0 && <p className="px-4 py-6 text-sm text-fg-subtle">Nenhum cliente ainda.</p>}
        {clientes.map((c) => (
          <div key={c.id} className="px-4 py-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{c.nome}</p>
              <p className="text-xs text-fg-subtle truncate">{[c.telefone, c.email].filter(Boolean).join(" · ")}</p>
            </div>
            <button onClick={() => excluir(c.id)} className="text-fg-subtle hover:text-red-400 shrink-0" aria-label="Excluir cliente">
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
