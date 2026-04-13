import { Navigate, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PropertiesPage from './pages/PropertiesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/admin/LoginPage';
import DashboardPage from './pages/admin/DashboardPage';

const AdminGuard = ({ children }) => {
  const isAuthed = Boolean(localStorage.getItem('adminToken'));
  return isAuthed ? children : <Navigate to="/admin/login" replace />;
};

export function App() {
  return (
    <Routes>
      <Route element={<HomePage />} path="/" />
      <Route element={<PropertiesPage />} path="/properties" />
      <Route element={<AboutPage />} path="/about" />
      <Route element={<ContactPage />} path="/contact" />
      <Route element={<Navigate to="/admin/login" replace />} path="/admin" />
      <Route element={<LoginPage />} path="/admin/login" />
      <Route
        element={
          <AdminGuard>
            <DashboardPage />
          </AdminGuard>
        }
        path="/admin/dashboard"
      />
    </Routes>
  );
}

export default App;
