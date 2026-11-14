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
        <p className="text-sm text-stone-500">{clientes.length} clientes cadastrados</p>
        <button
          onClick={() => setMostrarForm((s) => !s)}
          className="flex items-center gap-1.5 bg-stone-900 text-white text-sm font-medium px-3.5 py-2 rounded hover:bg-stone-800"
        >
          <Plus size={15} />
          Novo cliente
        </button>
      </div>

      {erro && <p className="text-sm text-red-600 bg-red-50 rounded px-3 py-2">{erro}</p>}

      {mostrarForm && (
        <form onSubmit={aoSubmeter} className="bg-white border border-stone-200 rounded p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {erroForm && <p className="col-span-1 sm:col-span-3 text-sm text-red-600">{erroForm}</p>}
          <input
            placeholder="Nome"
            value={form.nome}
            onChange={atualizarCampo("nome")}
            required
            className="border border-stone-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900"
          />
          <input
            placeholder="Telefone"
            value={form.telefone}
            onChange={atualizarCampo("telefone")}
            className="border border-stone-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900"
          />
          <input
            placeholder="E-mail"
            value={form.email}
            onChange={atualizarCampo("email")}
            className="border border-stone-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900"
          />
          <div className="col-span-1 sm:col-span-3 flex justify-end gap-2">
            <button type="button" onClick={() => setMostrarForm(false)} className="text-sm px-3 py-1.5 text-stone-600 hover:text-stone-900">
              Cancelar
            </button>
            <button type="submit" disabled={salvando} className="text-sm px-3.5 py-1.5 bg-stone-900 text-white rounded font-medium disabled:opacity-60">
              {salvando ? "Salvando..." : "Salvar cliente"}
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-stone-200 rounded divide-y divide-stone-100">
        {carregando && <p className="px-4 py-6 text-sm text-stone-400">Carregando...</p>}
        {!carregando && clientes.length === 0 && <p className="px-4 py-6 text-sm text-stone-400">Nenhum cliente ainda.</p>}
        {clientes.map((c) => (
          <div key={c.id} className="px-4 py-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{c.nome}</p>
              <p className="text-xs text-stone-500 truncate">{[c.telefone, c.email].filter(Boolean).join(" · ")}</p>
            </div>
            <button onClick={() => excluir(c.id)} className="text-stone-400 hover:text-red-600 shrink-0" aria-label="Excluir cliente">
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
