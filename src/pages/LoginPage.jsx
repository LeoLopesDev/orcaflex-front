import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FileText } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { extrairMensagemDeErro } from "../utils/errorMessage";

export function LoginPage() {
  const { login, carregando } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", senha: "" });
  const [erro, setErro] = useState(null);

  const atualizarCampo = (campo) => (e) => setForm((f) => ({ ...f, [campo]: e.target.value }));

  const aoSubmeter = async (e) => {
    e.preventDefault();
    setErro(null);
    try {
      await login(form);
      navigate("/dashboard");
    } catch (e2) {
      setErro(extrairMensagemDeErro(e2, "E-mail ou senha inválidos."));
    }
  };

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-2 mb-8 justify-center">
          <div className="w-8 h-8 rounded bg-brand flex items-center justify-center">
            <FileText size={16} className="text-white" />
          </div>
          <span className="text-lg font-semibold">Orça</span>
        </div>
        <div className="bg-surface border border-white/10 rounded p-6">
          <h1 className="text-lg font-semibold mb-1">Entrar</h1>
          <p className="text-sm text-fg-subtle mb-5">Acesse sua conta para continuar</p>

          {erro && <p className="text-sm text-red-400 bg-red-500/10 rounded px-3 py-2 mb-3">{erro}</p>}

          <form className="space-y-3" onSubmit={aoSubmeter}>
            <div>
              <label className="block text-sm text-fg-muted mb-1">E-mail</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={atualizarCampo("email")}
                className="w-full border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
              />
            </div>
            <div>
              <label className="block text-sm text-fg-muted mb-1">Senha</label>
              <input
                type="password"
                required
                value={form.senha}
                onChange={atualizarCampo("senha")}
                className="w-full border border-white/15 rounded px-3 py-2 text-sm bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-brand"
              />
            </div>
            <button
              type="submit"
              disabled={carregando}
              className="w-full bg-brand text-white rounded py-2 text-sm font-medium hover:bg-brand-hover disabled:opacity-60"
            >
              {carregando ? "Entrando..." : "Entrar"}
            </button>
          </form>
        </div>
        <p className="text-sm text-fg-subtle mt-4 text-center">
          Não tem conta? <Link to="/cadastro" className="text-fg font-medium">Criar conta</Link>
        </p>
      </div>
    </div>
  );
}
