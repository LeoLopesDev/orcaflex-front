import { useEffect, useState } from "react";
import { useEmpresa } from "../hooks/useEmpresa";
import { extrairMensagemDeErro } from "../utils/errorMessage";

const FORM_VAZIO = { nome: "", documento: "", telefone: "", email: "", endereco: "" };

export function EmpresaPage() {
  const { empresa, carregando, erro, atualizar } = useEmpresa();
  const [form, setForm] = useState(FORM_VAZIO);
  const [salvando, setSalvando] = useState(false);
  const [erroForm, setErroForm] = useState(null);
  const [salvo, setSalvo] = useState(false);

  useEffect(() => {
    if (empresa) {
      setForm({
        nome: empresa.nome ?? "",
        documento: empresa.documento ?? "",
        telefone: empresa.telefone ?? "",
        email: empresa.email ?? "",
        endereco: empresa.endereco ?? "",
      });
    }
  }, [empresa]);

  const atualizarCampo = (campo) => (e) => {
    setSalvo(false);
    setForm((f) => ({ ...f, [campo]: e.target.value }));
  };

  const aoSubmeter = async (e) => {
    e.preventDefault();
    setErroForm(null);
    setSalvando(true);
    try {
      await atualizar(form);
      setSalvo(true);
    } catch (e2) {
      setErroForm(extrairMensagemDeErro(e2, "Não foi possível salvar os dados da empresa."));
    } finally {
      setSalvando(false);
    }
  };

  if (carregando) return <p className="text-sm text-stone-400">Carregando...</p>;

  return (
    <div className="max-w-xl space-y-4">
      <p className="text-sm text-stone-500">
        Essas informações aparecem no cabeçalho de todos os orçamentos enviados.
      </p>

      {erro && <p className="text-sm text-red-600 bg-red-50 rounded px-3 py-2">{erro}</p>}

      <form onSubmit={aoSubmeter} className="bg-white border border-stone-200 rounded p-5 space-y-3">
        {erroForm && <p className="text-sm text-red-600">{erroForm}</p>}
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">Nome da empresa</label>
          <input
            value={form.nome}
            onChange={atualizarCampo("nome")}
            required
            className="w-full border border-stone-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">Documento</label>
            <input
              value={form.documento}
              onChange={atualizarCampo("documento")}
              className="w-full border border-stone-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">Telefone</label>
            <input
              value={form.telefone}
              onChange={atualizarCampo("telefone")}
              className="w-full border border-stone-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">E-mail</label>
          <input
            value={form.email}
            onChange={atualizarCampo("email")}
            className="w-full border border-stone-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">Endereço</label>
          <input
            value={form.endereco}
            onChange={atualizarCampo("endereco")}
            className="w-full border border-stone-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900"
          />
        </div>
        <div className="flex items-center gap-3 pt-1">
          <button type="submit" disabled={salvando} className="text-sm px-4 py-2 bg-stone-900 text-white rounded font-medium hover:bg-stone-800 disabled:opacity-60">
            {salvando ? "Salvando..." : "Salvar"}
          </button>
          {salvo && <span className="text-sm text-emerald-600">Dados salvos.</span>}
        </div>
      </form>
    </div>
  );
}
