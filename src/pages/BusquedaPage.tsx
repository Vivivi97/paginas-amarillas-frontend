import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { eventoService, cuponService } from '@/services';
import { Evento, Cupon } from '@/types';
import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const BusquedaPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [municipalidadId, setMunicipalidadId] = useState<number | undefined>();

  const { data: eventos } = useQuery({
    queryKey: ['busqueda-eventos', searchTerm, municipalidadId],
    queryFn: () => eventoService.search({ termino: searchTerm, municipalidadId }),
    enabled: searchTerm.length > 2,
  });

  const { data: cupones } = useQuery({
    queryKey: ['busqueda-cupones', searchTerm, municipalidadId],
    queryFn: () => cuponService.search({ termino: searchTerm, municipalidadId }),
    enabled: searchTerm.length > 2,
  });

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Búsqueda Avanzada</h1>
      
      <div className="mb-6 flex gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Buscar eventos o cupones..."
            className="w-full p-3 border rounded-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select 
          className="p-3 border rounded-lg"
          onChange={(e) => setMunicipalidadId(e.target.value ? parseInt(e.target.value) : undefined)}
        >
          <option value="">Todas las municipalidades</option>
          <option value="1">San Ramón</option>
          <option value="2">Palmares</option>
          <option value="3">Naranjo</option>
        </select>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          <Search className="w-5 h-5" />
        </button>
      </div>

      {searchTerm.length > 2 && (
        <div className="space-y-6">
          {/* Eventos */}
          {eventos && eventos.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold mb-4">Eventos</h2>
              <div className="space-y-2">
                {eventos.map((evento: Evento) => (
                  <Link 
                    key={evento.id} 
                    to={`/evento/${evento.id}`}
                    className="block p-3 bg-gray-50 rounded hover:bg-gray-100"
                  >
                    <div className="font-medium">{evento.nombre}</div>
                    <div className="text-sm text-gray-600">{evento.municipalidadNombre}</div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Cupones */}
          {cupones && cupones.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold mb-4">Cupones</h2>
              <div className="space-y-2">
                {cupones.map((cupon: Cupon) => (
                  <Link 
                    key={cupon.id} 
                    to={`/cupon/${cupon.id}`}
                    className="block p-3 bg-gray-50 rounded hover:bg-gray-100"
                  >
                    <div className="font-medium">{cupon.titulo}</div>
                    <div className="text-sm text-gray-600">{cupon.negocioNombre} - {cupon.municipalidadNombre}</div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {(!eventos?.length && !cupones?.length) && (
            <p className="text-gray-500">No se encontraron resultados</p>
          )}
        </div>
      )}
    </div>
  );
};

export default BusquedaPage;