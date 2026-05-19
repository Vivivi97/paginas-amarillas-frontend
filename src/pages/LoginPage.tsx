import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated, isAdmin } = useAuth(); // ← Agregar isAuthenticated e isAdmin
  const navigate = useNavigate();

  // Redirigir automáticamente después del login o si ya está autenticado
  useEffect(() => {
    if (isAuthenticated) {
      if (isAdmin) {
        navigate('/admin', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    }
  }, [isAuthenticated, isAdmin, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await login(email, password);
      toast.success('¡Bienvenido!');
      // No necesitas navigate aquí porque el useEffect lo manejará
      // cuando isAuthenticated cambie a true
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Error al iniciar sesión';
      toast.error(errorMessage);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Páginas Amarillas Occidente</h2>
        <h3 className="text-xl mb-2">Welcome Back!</h3>
        <p className="mb-6 text-gray-600">We are so happy to have you here.</p>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <input
              type="password"
              placeholder="Password"
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
            disabled={loading}
          >
            {loading ? 'Cargando...' : 'Login'}
          </button>
        </form>
        
        <div className="mt-4 text-center">
          <a href="/registro" className="text-blue-600 text-sm hover:underline">
            ¿No tienes cuenta? Regístrate
          </a>
        </div>
        <div className="mt-2 text-center">
          <a href="#" className="text-blue-600 text-sm hover:underline">
            Help
          </a>
        </div>
        
        <div className="mt-6 pt-4 border-t text-xs text-gray-500">
          <p className="font-semibold mb-1">Cuentas de prueba:</p>
          <p>👑 Admin: roberto.jimenez@admin.com</p>
          <p>👤 Usuario: caro.mora@demo.com</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;