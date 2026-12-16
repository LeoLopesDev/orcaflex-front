import { NavLink, Outlet, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, Wrench, FileText, Building2, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const ITENS_NAV = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/orcamentos", label: "Orçamentos", icon: FileText },
  { to: "/clientes", label: "Clientes", icon: Users },
  { to: "/servicos", label: "Serviços", icon: Wrench },
];

const TITULOS_POR_ROTA = [
  { prefixo: "/dashboard", titulo: "Dashboard" },
  { prefixo: "/orcamentos", titulo: "Orçamentos" },
  { prefixo: "/clientes", titulo: "Clientes" },
  { prefixo: "/servicos", titulo: "Serviços" },
  { prefixo: "/empresa", titulo: "Dados da empresa" },
];

function tituloDaRotaAtual(pathname) {
  const encontrado = TITULOS_POR_ROTA.find((r) => pathname.startsWith(r.prefixo));
  return encontrado?.titulo ?? "";
}

function MarcaOrca({ tamanho = "md" }) {
  const caixa = tamanho === "sm" ? "w-6 h-6" : "w-7 h-7";
  return (
    <div className="flex items-center gap-2">
      <div className={`${caixa} rounded bg-brand flex items-center justify-center`}>
        <FileText size={tamanho === "sm" ? 13 : 14} className="text-white" />
      </div>
      <span className="font-display font-semibold text-sm text-fg">Orça</span>
    </div>
  );
}

export function AppShell() {
  const { usuario, logout } = useAuth();
  const location = useLocation();

  const classeItem = ({ isActive }) =>
    `w-full flex items-center gap-2.5 px-3 py-2 rounded text-sm text-left transition-colors ${
      isActive
        ? "bg-brand/15 text-brand-soft"
        : "text-fg-subtle hover:bg-white/5 hover:text-fg"
    }`;

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-ink text-fg">
      {/* sidebar desktop */}
      <aside className="hidden md:flex w-56 shrink-0 bg-surface border-r border-white/10 flex-col">
        <div className="px-5 py-5">
          <MarcaOrca />
        </div>
        <nav className="flex-1 px-3 space-y-1">
          {ITENS_NAV.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={classeItem}>
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="px-3 pb-4 space-y-1">
          <NavLink to="/empresa" className={classeItem}>
            <Building2 size={16} />
            Empresa
          </NavLink>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded text-sm text-left text-fg-subtle hover:bg-white/5 hover:text-fg transition-colors"
          >
            <LogOut size={16} />
            Sair
          </button>
        </div>
      </aside>

      {/* topo mobile */}
      <div className="md:hidden flex items-center justify-between bg-surface border-b border-white/10 px-4 py-3">
        <MarcaOrca tamanho="sm" />
        <div className="flex items-center gap-1 text-fg-muted">
          <NavLink to="/empresa" className="p-1.5 rounded" aria-label="Dados da empresa">
            <Building2 size={18} />
          </NavLink>
          <button onClick={logout} className="p-1.5 rounded" aria-label="Sair">
            <LogOut size={18} />
          </button>
        </div>
      </div>

      {/* navegação inferior mobile */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-10 bg-surface border-t border-white/10 flex items-stretch">
        {ITENS_NAV.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] ${
                isActive ? "text-brand-soft" : "text-fg-subtle"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <main className="flex-1 min-w-0 pb-16 md:pb-0">
        <div className="border-b border-white/10 bg-surface">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
            <h1 className="text-base font-semibold text-fg">{tituloDaRotaAtual(location.pathname)}</h1>
            <div className="flex items-center gap-2 text-sm text-fg-subtle">
              <div className="w-7 h-7 rounded-full bg-brand/20 flex items-center justify-center text-xs font-medium text-brand-soft">
                {(usuario?.nome ?? "?").slice(0, 2).toUpperCase()}
              </div>
              <span className="hidden sm:inline">{usuario?.nome}</span>
            </div>
          </div>
        </div>
        <div className="p-4 sm:p-6 max-w-5xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
