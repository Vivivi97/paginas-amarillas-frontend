import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { AuthProvider } from '@/context/AuthContext';
import toast from 'react-hot-toast';

// Layout Components
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';

// Page Components
import HomePage from '@/pages/HomePage';
import MunicipalidadPage from '@/pages/MunicipalidadPage';
import BusquedaPage from '@/pages/BusquedaPage';
import LoginPage from '@/pages/LoginPage';
import RegistroPage from '@/pages/RegistroPage';
import AdminPage from '@/pages/AdminPage';
import EventoDetallePage from '@/pages/EventoDetallePage';
import CuponDetallePage from '@/pages/CuponDetallePage';
import EditarEventoPage from '@/pages/EditarEventoPage';
import EditarCuponPage from '@/pages/EditarCuponPage';
import EditarMunicipalidadPage from '@/pages/EditarMunicipalidadPage';
import EditarUsuarioPage from '@/pages/EditarUsuarioPage';
import NuevoEventoPage from '@/pages/NuevoEventoPage';
import NuevoCuponPage from '@/pages/NuevoCuponPage';
import NuevaMunicipalidadPage from '@/pages/NuevaMunicipalidadPage';
import NuevoUsuarioPage from '@/pages/NuevoUsuarioPage';

// Loading Component
import LoadingSpinner from '@/components/common/LoadingSpinner';

// Componente para proteger rutas de admin
const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isAdmin, isLoading } = useAuth();
  
  if (isLoading) {
    return <LoadingSpinner />;
  }
  
  if (!isAuthenticated) {
    toast.error('Debes iniciar sesión primero');
    return <Navigate to="/login" replace />;
  }
  
  if (!isAdmin) {
    toast.error('No tienes permisos de administrador para acceder a esta página');
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const { isAuthenticated, isLoading, isAdmin } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/municipalidad/:id" element={<MunicipalidadPage />} />
          <Route path="/busqueda" element={<BusquedaPage />} />
          <Route path="/evento/:id" element={<EventoDetallePage />} />
          <Route path="/cupon/:id" element={<CuponDetallePage />} />
          
          {/* Auth Routes */}
          <Route 
            path="/login" 
            element={!isAuthenticated ? <LoginPage /> : <Navigate to={isAdmin ? "/admin" : "/"} replace />} 
          />
          <Route 
            path="/registro" 
            element={!isAuthenticated ? <RegistroPage /> : <Navigate to="/" replace />} 
          />
          
          {/* Admin Routes - Protegidas */}
          <Route 
            path="/admin/*" 
            element={
              <AdminRoute>
                <AdminPage />
              </AdminRoute>
            } 
          />

          <Route 
            path="/admin/editar-evento/:id" 
            element={
              <AdminRoute>
                <EditarEventoPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/editar-cupon/:id" 
            element={
              <AdminRoute>
                <EditarCuponPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/editar-municipalidad/:id" 
            element={
              <AdminRoute>
                <EditarMunicipalidadPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/editar-usuario/:id" 
            element={
              <AdminRoute>
                <EditarUsuarioPage />
              </AdminRoute>
            } 
          />
          <Route path="/admin/nuevo-evento" element={
            <AdminRoute>
              <NuevoEventoPage />
            </AdminRoute>
          } />
          <Route path="/admin/nuevo-cupon" element={
            <AdminRoute>
              <NuevoCuponPage />
            </AdminRoute>
          } />
          <Route path="/admin/nuevo-municipalidad" element={
            <AdminRoute>
              <NuevaMunicipalidadPage />
            </AdminRoute>
          } />
          <Route path="/admin/nuevo-usuario" element={
            <AdminRoute>
              <NuevoUsuarioPage />
            </AdminRoute>
          } />
          
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;