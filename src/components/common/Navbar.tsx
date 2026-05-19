import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

const Navbar: React.FC = () => {
  const { isAuthenticated, user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Sesión cerrada correctamente');
    navigate('/');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-xl font-bold">
            Páginas Amarillas Occidente
          </Link>
          
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm">
                  Hola, {user?.nombre}
                </span>
                
                {/* Mostrar link de admin SOLO si es admin */}
                {isAdmin && (
                  <Link 
                    to="/admin" 
                    className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm transition-colors"
                  >
                    Panel Admin
                  </Link>
                )}
                
                <button
                  onClick={handleLogout}
                  className="bg-gray-700 hover:bg-gray-800 px-3 py-1 rounded text-sm transition-colors"
                >
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <>
                <Link to="/busqueda" className="hover:text-gray-200">
                  Búsqueda
                </Link>
                <Link to="/login" className="hover:text-gray-200">
                  Iniciar Sesión
                </Link>
                <Link to="/registro" className="hover:text-gray-200">
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
