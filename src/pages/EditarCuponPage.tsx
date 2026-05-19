import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { adminService } from '@/services/adminService';
import { useAuth } from '@/context/AuthContext';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const EditarCuponPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    titulo: '',
    informacion: '',
    comoUsar: '',
    validoHasta: '',
    valoracion: 0,
    disponibles: 0,
    negocioNombre: '',
    negocioDireccion: '',
    negocioTelefono: '',
    municipalidadId: 0
  });

  const { data: cupon, isLoading } = useQuery({
    queryKey: ['cupon', id],
    queryFn: () => adminService.getCupon(parseInt(id!)),
    enabled: !!id && isAdmin,
  });

  const { data: municipalidades } = useQuery({
    queryKey: ['municipalidades'],
    queryFn: () => adminService.getMunicipalidades(),
    enabled: isAdmin,
  });

  useEffect(() => {
    if (cupon) {
      setFormData({
        titulo: cupon.titulo || '',
        informacion: cupon.informacion || '',
        comoUsar: cupon.comoUsar || '',
        validoHasta: cupon.validoHasta ? cupon.validoHasta.split('T')[0] : '',
        valoracion: cupon.valoracion || 0,
        disponibles: cupon.disponibles || 0,
        negocioNombre: cupon.negocioNombre || '',
        negocioDireccion: cupon.negocioDireccion || '',
        negocioTelefono: cupon.negocioTelefono || '',
        municipalidadId: cupon.municipalidadId || 0
      });
    }
  }, [cupon]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await adminService.updateCupon(parseInt(id!), formData);
      toast.success('Cupón actualizado correctamente');
      navigate('/admin');
    } catch (error) {
      toast.error('Error al actualizar el cupón');
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Editar Cupón</h1>
      
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6">
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Municipalidad</label>
          <select
            name="municipalidadId"
            value={formData.municipalidadId}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">Seleccione una municipalidad</option>
            {municipalidades?.map((m: any) => (
              <option key={m.id} value={m.id}>{m.nombre}</option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Título</label>
          <input
            type="text"
            name="titulo"
            value={formData.titulo}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Información</label>
          <textarea
            name="informacion"
            value={formData.informacion}
            onChange={handleChange}
            rows={4}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Cómo usar</label>
          <textarea
            name="comoUsar"
            value={formData.comoUsar}
            onChange={handleChange}
            rows={3}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Válido hasta</label>
          <input
            type="date"
            name="validoHasta"
            value={formData.validoHasta}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Valoración (0-5)</label>
          <input
            type="number"
            name="valoracion"
            value={formData.valoracion}
            onChange={handleChange}
            min="0"
            max="5"
            step="1"
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Disponibles</label>
          <input
            type="number"
            name="disponibles"
            value={formData.disponibles}
            onChange={handleChange}
            min="0"
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Nombre del Negocio</label>
          <input
            type="text"
            name="negocioNombre"
            value={formData.negocioNombre}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Dirección del Negocio</label>
          <input
            type="text"
            name="negocioDireccion"
            value={formData.negocioDireccion}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Teléfono del Negocio</label>
          <input
            type="text"
            name="negocioTelefono"
            value={formData.negocioTelefono}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
          >
            {loading ? 'Guardando...' : 'Guardar'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/admin')}
            className="flex-1 bg-gray-500 text-white py-2 rounded hover:bg-gray-600 transition-colors"
          >
            Volver
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditarCuponPage;