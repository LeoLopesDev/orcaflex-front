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

  if (carregando) return <p className="text-sm text-fg-subtle">Carregando...</p>;

  return (
    <div className="max-w-xl space-y-4">
      <p className="text-sm text-fg-subtle">
        Essas informações aparecem no cabeçalho de todos os orçamentos enviados.
      </p>

      {erro && <p className="text-sm text-red-400 bg-red-500/10 rounded px-3 py-2">{erro}</p>}

      <form onSubmit={aoSubmeter} className="bg-surface border border-white/10 rounded p-5 space-y-3">
        {erroForm && <p className="text-sm text-red-400">{erroForm}</p>}
        <div>
          <label className="block text-sm font-medium text-fg-muted mb-1.5">Nome da empresa</label>
          <input
            value={form.nome}
            onChange={atualizarCampo("nome")}
            required
            className="w-full border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-fg-muted mb-1.5">Documento</label>
            <input
              value={form.documento}
              onChange={atualizarCampo("documento")}
              className="w-full border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-fg-muted mb-1.5">Telefone</label>
            <input
              value={form.telefone}
              onChange={atualizarCampo("telefone")}
              className="w-full border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-fg-muted mb-1.5">E-mail</label>
          <input
            value={form.email}
            onChange={atualizarCampo("email")}
            className="w-full border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-fg-muted mb-1.5">Endereço</label>
          <input
            value={form.endereco}
            onChange={atualizarCampo("endereco")}
            className="w-full border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
          />
        </div>
        <div className="flex items-center gap-3 pt-1">
          <button type="submit" disabled={salvando} className="text-sm px-4 py-2 bg-brand text-white rounded font-medium hover:bg-brand-hover disabled:opacity-60">
            {salvando ? "Salvando..." : "Salvar"}
          </button>
          {salvo && <span className="text-sm text-emerald-400">Dados salvos.</span>}
        </div>
      </form>
    </div>
  );
}
