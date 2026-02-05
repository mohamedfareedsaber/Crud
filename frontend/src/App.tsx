import { BrowserRouter, Navigate, Route, Routes, Link } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { RoutersPage } from './pages/RoutersPage';
import { PoliciesPage } from './pages/PoliciesPage';
import { Layout } from './components/Layout';

function ProtectedApp() {
  return (
    <Layout>
      <nav className="mb-4 flex gap-3 text-sm">
        <Link to="/">Dashboard</Link>
        <Link to="/routers">Routers</Link>
        <Link to="/policies">Policies</Link>
      </nav>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/routers" element={<RoutersPage />} />
        <Route path="/policies" element={<PoliciesPage />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  const token = useAuthStore((s) => s.token);

  return (
    <BrowserRouter>
      {token ? <ProtectedApp /> : <Routes><Route path="*" element={<LoginPage />} /></Routes>}
      {!token && <Navigate to="/" />}
    </BrowserRouter>
  );
}
