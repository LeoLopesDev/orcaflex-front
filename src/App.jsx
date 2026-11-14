import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import { AppShell } from "./components/AppShell";

import { LoginPage } from "./pages/LoginPage";
import { CadastroPage } from "./pages/CadastroPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ClientesPage } from "./pages/ClientesPage";
import { ServicosPage } from "./pages/ServicosPage";
import { EmpresaPage } from "./pages/EmpresaPage";
import { OrcamentosListPage } from "./pages/OrcamentosListPage";
import { OrcamentoFormPage } from "./pages/OrcamentoFormPage";
import { OrcamentoDetailPage } from "./pages/OrcamentoDetailPage";
import { OrcamentoPublicoPage } from "./pages/OrcamentoPublicoPage";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* públicas */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/cadastro" element={<CadastroPage />} />
          <Route path="/orcamento/:token" element={<OrcamentoPublicoPage />} />

          {/* autenticadas */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppShell />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/clientes" element={<ClientesPage />} />
              <Route path="/servicos" element={<ServicosPage />} />
              <Route path="/empresa" element={<EmpresaPage />} />
              <Route path="/orcamentos" element={<OrcamentosListPage />} />
              <Route path="/orcamentos/novo" element={<OrcamentoFormPage />} />
              <Route path="/orcamentos/:id/editar" element={<OrcamentoFormPage />} />
              <Route path="/orcamentos/:id" element={<OrcamentoDetailPage />} />
            </Route>
          </Route>

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
