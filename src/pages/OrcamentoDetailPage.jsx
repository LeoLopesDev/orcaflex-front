import { useMemo, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, Eye, MessageCircle, Copy, Check } from "lucide-react";
import { useOrcamento } from "../hooks/useOrcamento";
import { useClientes } from "../hooks/useClientes";
import { useEmpresa } from "../hooks/useEmpresa";
import { StatusBadge } from "../components/StatusBadge";
import { formatarMoeda } from "../utils/money";
import { extrairMensagemDeErro } from "../utils/errorMessage";
import { construirLinkWhatsApp, montarMensagemOrcamento } from "../utils/whatsapp";

export function OrcamentoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orcamento, carregando, erro, enviar, reabrir } = useOrcamento(id);
  const { clientes } = useClientes();
  const { empresa } = useEmpresa();
  const [erroAcao, setErroAcao] = useState(null);
  const [executando, setExecutando] = useState(false);
  const [linkCopiado, setLinkCopiado] = useState(false);

  const cliente = useMemo(
    () => clientes.find((c) => c.id === orcamento?.clienteId),
    [clientes, orcamento]
  );

  const executarAcao = async (acao) => {
    setErroAcao(null);
    setExecutando(true);
    try {
      await acao();
    } catch (e) {
      setErroAcao(extrairMensagemDeErro(e, "Não foi possível concluir a ação."));
    } finally {
      setExecutando(false);
    }
  };

  if (carregando) return <p className="text-sm text-fg-subtle">Carregando...</p>;
  if (erro) return <p className="text-sm text-red-400 bg-red-500/10 rounded px-3 py-2">{erro}</p>;
  if (!orcamento) return null;

  const linkPublico = `${window.location.origin}/orcamento/${orcamento.tokenPublico}`;

  const abrirWhatsApp = () => {
    const mensagem = montarMensagemOrcamento({
      nomeEmpresa: empresa?.nome ?? "nossa empresa",
      numero: orcamento.numero,
      nomeCliente: cliente?.nome,
      total: orcamento.total,
      linkPublico,
    });
    window.open(construirLinkWhatsApp(cliente?.telefone, mensagem), "_blank");
  };

  // No rascunho, enviar por WhatsApp também marca o orçamento como
  // ENVIADO no backend — é o mesmo "enviar" de antes, só que a ação
  // já deixa o cliente com a mensagem pronta pra abrir o WhatsApp.
  const enviarPorWhatsApp = async () => {
    setErroAcao(null);
    setExecutando(true);
    try {
      await enviar();
      abrirWhatsApp();
    } catch (e) {
      setErroAcao(extrairMensagemDeErro(e, "Não foi possível enviar o orçamento."));
    } finally {
      setExecutando(false);
    }
  };

  const copiarLink = async () => {
    try {
      await navigator.clipboard.writeText(linkPublico);
      setLinkCopiado(true);
      setTimeout(() => setLinkCopiado(false), 2000);
    } catch {
      setErroAcao("Não foi possível copiar o link. Copie manualmente pela barra de endereço.");
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate("/orcamentos")} className="flex items-center gap-1.5 text-sm text-fg-subtle hover:text-fg">
          <ArrowLeft size={15} />
          Voltar
        </button>
        <StatusBadge status={orcamento.status} />
      </div>

      {erroAcao && <p className="text-sm text-red-400 bg-red-500/10 rounded px-3 py-2">{erroAcao}</p>}

      <div className="bg-surface border border-white/10 rounded p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-fg-subtle font-mono">Orçamento #{orcamento.numero}</p>
            <h2 className="text-lg font-semibold">{cliente?.nome ?? "Cliente"}</h2>
          </div>
          <div className="text-right">
            <p className="text-xs text-fg-subtle">Total</p>
            <p className="text-xl font-semibold">{formatarMoeda(orcamento.total)}</p>
          </div>
        </div>

        <div className="divide-y divide-white/5 border-t border-white/5">
          {orcamento.itens.map((item) => (
            <div key={item.id} className="flex items-center justify-between py-2 text-sm">
              <span>{item.descricao}</span>
              <span className="text-fg-subtle">
                {item.quantidade} × {formatarMoeda(item.precoUnitario)} = {formatarMoeda(item.subtotal)}
              </span>
            </div>
          ))}
        </div>

        <div className="text-sm text-fg-subtle mt-3">
          Subtotal {formatarMoeda(orcamento.subtotal)} · Desconto {formatarMoeda(orcamento.desconto)}
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
          <div>
            <p className="text-fg-subtle text-xs">Validade</p>
            <p>{orcamento.validade || "—"}</p>
          </div>
          <div>
            <p className="text-fg-subtle text-xs">Prazo de execução</p>
            <p>{orcamento.prazoExecucao || "—"}</p>
          </div>
          <div className="col-span-2">
            <p className="text-fg-subtle text-xs">Condições de pagamento</p>
            <p>{orcamento.condicoesPagamento || "—"}</p>
          </div>
          {orcamento.observacoes && (
            <div className="col-span-2">
              <p className="text-fg-subtle text-xs">Observações</p>
              <p>{orcamento.observacoes}</p>
            </div>
          )}
          {orcamento.status === "RECUSADO" && orcamento.observacaoRecusa && (
            <div className="col-span-2 bg-red-500/10 text-red-400 text-sm rounded p-3">
              Motivo da recusa: {orcamento.observacaoRecusa}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {orcamento.status === "RASCUNHO" && (
          <>
            <Link to={`/orcamentos/${orcamento.id}/editar`} className="text-sm px-4 py-2 border border-white/15 rounded font-medium text-fg-muted hover:border-white/25">
              Editar
            </Link>
            <button
              onClick={copiarLink}
              className="flex items-center gap-1.5 text-sm px-4 py-2 border border-white/15 rounded font-medium text-fg-muted hover:border-white/25"
            >
              {linkCopiado ? <Check size={14} /> : <Copy size={14} />}
              {linkCopiado ? "Link copiado" : "Copiar link"}
            </button>
            <button
              onClick={enviarPorWhatsApp}
              disabled={executando}
              className="flex items-center gap-1.5 text-sm px-4 py-2 bg-emerald-600 text-white rounded font-medium hover:bg-emerald-700 disabled:opacity-60"
            >
              <MessageCircle size={14} />
              Enviar por WhatsApp
            </button>
          </>
        )}
        {["ENVIADO", "VISUALIZADO"].includes(orcamento.status) && (
          <>
            <button
              onClick={() => executarAcao(reabrir)}
              disabled={executando}
              className="text-sm px-4 py-2 border border-white/15 rounded font-medium text-fg-muted hover:border-white/25 disabled:opacity-60"
            >
              Voltar para rascunho
            </button>
            <button
              onClick={copiarLink}
              className="flex items-center gap-1.5 text-sm px-4 py-2 border border-white/15 rounded font-medium text-fg-muted hover:border-white/25"
            >
              {linkCopiado ? <Check size={14} /> : <Copy size={14} />}
              {linkCopiado ? "Link copiado" : "Copiar link"}
            </button>
            <a
              href={linkPublico}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-sm px-4 py-2 border border-white/15 rounded font-medium text-fg-muted hover:border-white/25"
            >
              <Eye size={14} />
              Ver como o cliente vê
            </a>
            <button
              onClick={abrirWhatsApp}
              className="flex items-center gap-1.5 text-sm px-4 py-2 bg-emerald-600 text-white rounded font-medium hover:bg-emerald-700"
            >
              <MessageCircle size={14} />
              Reenviar por WhatsApp
            </button>
          </>
        )}
        {["APROVADO", "RECUSADO"].includes(orcamento.status) && (
          <>
            <button
              onClick={copiarLink}
              className="flex items-center gap-1.5 text-sm px-4 py-2 border border-white/15 rounded font-medium text-fg-muted hover:border-white/25"
            >
              {linkCopiado ? <Check size={14} /> : <Copy size={14} />}
              {linkCopiado ? "Link copiado" : "Copiar link"}
            </button>
            <a
              href={linkPublico}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-sm px-4 py-2 border border-white/15 rounded font-medium text-fg-muted hover:border-white/25"
            >
              <Eye size={14} />
              Ver página do cliente
            </a>
          </>
        )}
      </div>

      <div className="bg-surface border border-white/10 rounded p-5">
        <h3 className="text-sm font-semibold mb-3">Histórico</h3>
        <div className="space-y-2 text-sm">
          <LinhaHistorico rotulo="Criado" />
          {orcamento.enviadoEm && <LinhaHistorico rotulo="Enviado" data={orcamento.enviadoEm} />}
          {orcamento.visualizadoEm && <LinhaHistorico rotulo="Visualizado pelo cliente" data={orcamento.visualizadoEm} />}
          {orcamento.respondidoEm && (
            <LinhaHistorico
              rotulo={orcamento.status === "APROVADO" ? "Aprovado pelo cliente" : "Recusado pelo cliente"}
              data={orcamento.respondidoEm}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function LinhaHistorico({ rotulo, data }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-1.5 h-1.5 rounded-full bg-fg-subtle" />
      <span className="flex-1">{rotulo}</span>
      {data && <span className="text-fg-subtle text-xs">{new Date(data).toLocaleString("pt-BR")}</span>}
    </div>
  );
}
