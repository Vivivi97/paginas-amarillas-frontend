import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { adminService } from '@/services/adminService';
import { useAuth } from '@/context/AuthContext';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const AdminPage: React.FC = () => {
  const { isAdmin, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('eventos');

  // Verificar permisos al cargar la página
  useEffect(() => {
    if (!authLoading && !isAdmin) {
      toast.error('No tienes permisos para acceder a esta página');
      navigate('/');
    }
  }, [isAdmin, authLoading, navigate]);

  // Queries para eventos
  const eventosQuery = useQuery({
    queryKey: ['admin-eventos'],
    queryFn: () => adminService.getEventos(),
    enabled: isAdmin,
  });

  // Queries para cupones
  const cuponesQuery = useQuery({
    queryKey: ['admin-cupones'],
    queryFn: () => adminService.getCupones(),
    enabled: isAdmin,
  });

  // Query para estadísticas
  const statsQuery = useQuery({
    queryKey: ['admin-stats'],
    queryFn: () => adminService.getStats(),
    enabled: isAdmin,
  });

  const { 
  data: municipalidades, 
  isLoading: municipalidadesLoading 
} = useQuery({
  queryKey: ['admin-municipalidades'],
  queryFn: () => adminService.getMunicipalidades(),
  enabled: isAdmin,
});

// Query para usuarios
const { 
  data: usuarios, 
  isLoading: usuariosLoading 
} = useQuery({
  queryKey: ['admin-usuarios'],
  queryFn: () => adminService.getUsuarios(),
  enabled: isAdmin,
});

  // Función para manejar edición
  const handleEdit = (id: number, type: string) => {
    switch(type) {
      case 'evento':
        navigate(`/admin/editar-evento/${id}`);
        break;
      case 'cupon':
        navigate(`/admin/editar-cupon/${id}`);
        break;
      case 'municipalidad':
        navigate(`/admin/editar-municipalidad/${id}`);
        break;
      case 'usuario':
        navigate(`/admin/editar-usuario/${id}`);
        break;
      default:
        break;
    }
  };

    // Función para crear nuevo
  const handleCreate = (type: string) => {
    navigate(`/admin/nuevo-${type}`);
  };

    // Función para eliminar
    const handleDelete = async (id: number, type: string, nombre: string) => {
      if (window.confirm(`¿Estás seguro de eliminar ${nombre}?`)) {
        try {
          switch(type) {
            case 'evento':
              await adminService.deleteEvento(id);
              await eventosQuery.refetch();
              break;
            case 'cupon':
              await adminService.deleteCupon(id);
              await cuponesQuery.refetch();
              break;
            case 'municipalidad':
              await adminService.deleteMunicipalidad(id);
              break;
            case 'usuario':
              await adminService.deleteUsuario(id);
              break;
          }
          await statsQuery.refetch();
          toast.success(`${type} eliminado correctamente`);
        } catch (error) {
          toast.error(`Error al eliminar ${type}`);
        }
      }
    };

  if (authLoading || !isAdmin) {
    return <LoadingSpinner />;
  }

  if (statsQuery.isLoading) return <LoadingSpinner />;

  const eventos = eventosQuery.data || [];
  const cupones = cuponesQuery.data || [];
  const stats = statsQuery.data;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Administración de Base de Datos</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-blue-100 p-4 rounded-lg shadow">
          <div className="text-2xl font-bold">{stats?.totalEventos || 0}</div>
          <div className="text-gray-600">Eventos</div>
        </div>
        <div className="bg-green-100 p-4 rounded-lg shadow">
          <div className="text-2xl font-bold">{stats?.totalCupones || 0}</div>
          <div className="text-gray-600">Cupones</div>
        </div>
        <div className="bg-purple-100 p-4 rounded-lg shadow">
          <div className="text-2xl font-bold">{stats?.totalUsuarios || 0}</div>
          <div className="text-gray-600">Usuarios</div>
        </div>
        <div className="bg-yellow-100 p-4 rounded-lg shadow">
          <div className="text-2xl font-bold">{stats?.totalRedenciones || 0}</div>
          <div className="text-gray-600">Redenciones</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 border-b">
        <button
          className={`px-4 py-2 mr-2 rounded-t-lg transition-colors ${
            activeTab === 'eventos' 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-200 hover:bg-gray-300'
          }`}
          onClick={() => setActiveTab('eventos')}
        >
          Eventos
        </button>
        <button
          className={`px-4 py-2 mr-2 rounded-t-lg transition-colors ${
            activeTab === 'cupones' 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-200 hover:bg-gray-300'
          }`}
          onClick={() => setActiveTab('cupones')}
        >
          Cupones
        </button>
        <button
          className={`px-4 py-2 mr-2 rounded-t-lg transition-colors ${
            activeTab === 'municipalidades' 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-200 hover:bg-gray-300'
          }`}
          onClick={() => setActiveTab('municipalidades')}
        >
          Municipalidades
        </button>
        <button
          className={`px-4 py-2 rounded-t-lg transition-colors ${
            activeTab === 'usuarios' 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-200 hover:bg-gray-300'
          }`}
          onClick={() => setActiveTab('usuarios')}
        >
          Usuarios
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'eventos' && (
          <div>
            <div className="mb-4 flex justify-end">
              <button
                onClick={() => handleCreate('evento')}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition-colors"
              >
                + Nuevo Evento
              </button>
            </div>
            <table className="w-full min-w-[600px]">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-left">ID</th>
                  <th className="p-3 text-left">Nombre</th>
                  <th className="p-3 text-left">Municipalidad</th>
                  <th className="p-3 text-left">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {eventos.map((evento: any) => (
                  <tr key={evento.id} className="border-t hover:bg-gray-50">
                    <td className="p-3">{evento.id}</td>
                    <td className="p-3">{evento.nombre}</td>
                    <td className="p-3">{evento.municipalidadNombre}</td>
                    <td className="p-3">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleEdit(evento.id, 'evento')}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition-colors"
                        >
                          Editar
                        </button>
                        <button 
                          onClick={() => handleDelete(evento.id, 'evento', evento.nombre)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {eventos.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-gray-500">
                      No hay eventos registrados
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'cupones' && (
          <div>
            <div className="mb-4 flex justify-end">
              <button
                onClick={() => handleCreate('cupon')}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition-colors"
              >
                + Nuevo Cupón
              </button>
            </div>
            <table className="w-full min-w-[600px]">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-left">ID</th>
                  <th className="p-3 text-left">Título</th>
                  <th className="p-3 text-left">Negocio</th>
                  <th className="p-3 text-left">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {cupones.map((cupon: any) => (
                  <tr key={cupon.id} className="border-t hover:bg-gray-50">
                    <td className="p-3">{cupon.id}</td>
                    <td className="p-3">{cupon.titulo}</td>
                    <td className="p-3">{cupon.negocioNombre || '-'}</td>
                    <td className="p-3">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleEdit(cupon.id, 'cupon')}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition-colors"
                        >
                          Editar
                        </button>
                        <button 
                          onClick={() => handleDelete(cupon.id, 'cupon', cupon.titulo)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {cupones.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-gray-500">
                      No hay cupones registrados
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* codigo nuevo para municipalidades */}
        {activeTab === 'municipalidades' && (
          <div>
            <div className="mb-4 flex justify-end">
              <button
                onClick={() => handleCreate('municipalidad')}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition-colors"
              >
                + Nueva Municipalidad
              </button>
            </div>
            <table className="w-full min-w-[600px]">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-left">ID</th>
                  <th className="p-3 text-left">Nombre</th>
                  <th className="p-3 text-left">Descripción</th>
                  <th className="p-3 text-left">Fecha Registro</th>
                  <th className="p-3 text-left">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {municipalidades && municipalidades.length > 0 ? (
                  municipalidades.map((municipalidad: any) => (
                    <tr key={municipalidad.id} className="border-t hover:bg-gray-50">
                      <td className="p-3">{municipalidad.id}</td>
                      <td className="p-3 font-medium">{municipalidad.nombre}</td>
                      <td className="p-3">{municipalidad.descripcion || '-'}</td>
                      <td className="p-3">{new Date(municipalidad.fechaRegistro).toLocaleDateString()}</td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <button 
                            onClick={() => handleEdit(municipalidad.id, 'municipalidad')}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition-colors"
                          >
                            Editar
                          </button>
                          <button 
                            onClick={() => handleDelete(municipalidad.id, 'municipalidad', municipalidad.nombre)}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-500">
                      {municipalidadesLoading ? 'Cargando...' : 'No hay municipalidades registradas'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'usuarios' && (
          <div>
            <div className="mb-4 flex justify-end">
              <button
                onClick={() => handleCreate('usuario')}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition-colors"
              >
                + Nuevo Usuario
              </button>
            </div>
            <table className="w-full min-w-[600px]">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-left">ID</th>
                  <th className="p-3 text-left">Nombre</th>
                  <th className="p-3 text-left">Correo</th>
                  <th className="p-3 text-left">Teléfono</th>
                  <th className="p-3 text-left">Rol</th>
                  <th className="p-3 text-left">Fecha Registro</th>
                  <th className="p-3 text-left">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios && usuarios.length > 0 ? (
                  usuarios.map((usuario: any) => (
                    <tr key={usuario.id} className="border-t hover:bg-gray-50">
                      <td className="p-3">{usuario.id}</td>
                      <td className="p-3 font-medium">{usuario.nombre}</td>
                      <td className="p-3">{usuario.correo}</td>
                      <td className="p-3">{usuario.telefono || '-'}</td>
                      <td className="p-3">
                        {usuario.esAdmin ? (
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Administrador</span>
                        ) : (
                          <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs">Usuario</span>
                        )}
                      </td>
                      <td className="p-3">{new Date(usuario.fechaRegistro).toLocaleDateString()}</td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <button 
                            onClick={() => handleEdit(usuario.id, 'usuario')}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition-colors"
                          >
                            Editar
                          </button>
                          <button 
                            onClick={() => handleDelete(usuario.id, 'usuario', usuario.nombre)}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-gray-500">
                      {usuariosLoading ? 'Cargando...' : 'No hay usuarios registrados'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
  );
};

export default AdminPage;