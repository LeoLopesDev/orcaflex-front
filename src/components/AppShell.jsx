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

export function AppShell() {
  const { usuario, logout } = useAuth();
  const location = useLocation();

  const classeItem = ({ isActive }) =>
    `w-full flex items-center gap-2.5 px-3 py-2 rounded text-sm text-left ${
      isActive ? "bg-stone-800 text-white" : "text-stone-300 hover:bg-stone-800/60"
    }`;

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-stone-50 text-stone-900">
      {/* sidebar desktop */}
      <aside className="hidden md:flex w-56 shrink-0 bg-stone-900 text-stone-300 flex-col">
        <div className="flex items-center gap-2 px-5 py-5">
          <div className="w-7 h-7 rounded bg-white flex items-center justify-center">
            <FileText size={14} className="text-stone-900" />
          </div>
          <span className="text-white font-semibold text-sm">Orça</span>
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
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded text-sm text-left text-stone-400 hover:bg-stone-800/60"
          >
            <LogOut size={16} />
            Sair
          </button>
        </div>
      </aside>

      {/* topo mobile */}
      <div className="md:hidden flex items-center justify-between bg-stone-900 text-white px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-white flex items-center justify-center">
            <FileText size={13} className="text-stone-900" />
          </div>
          <span className="font-semibold text-sm">Orça</span>
        </div>
        <div className="flex items-center gap-1">
          <NavLink to="/empresa" className="p-1.5 rounded" aria-label="Dados da empresa">
            <Building2 size={18} />
          </NavLink>
          <button onClick={logout} className="p-1.5 rounded" aria-label="Sair">
            <LogOut size={18} />
          </button>
        </div>
      </div>

      {/* navegação inferior mobile */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-10 bg-stone-900 border-t border-stone-800 flex items-stretch">
        {ITENS_NAV.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] ${
                isActive ? "text-white" : "text-stone-400"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <main className="flex-1 min-w-0 pb-16 md:pb-0">
        <div className="border-b border-stone-200 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
            <h1 className="text-base font-semibold">{tituloDaRotaAtual(location.pathname)}</h1>
            <div className="flex items-center gap-2 text-sm text-stone-500">
              <div className="w-7 h-7 rounded-full bg-stone-200 flex items-center justify-center text-xs font-medium text-stone-700">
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
