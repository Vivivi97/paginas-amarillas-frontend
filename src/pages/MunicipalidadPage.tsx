import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { eventoService, cuponService } from '@/services';
import { Evento, Cupon } from '@/types';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { Calendar, Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';

const MunicipalidadPage: React.FC = () => {
  const { id } = useParams();
  const municipalidadId = parseInt(id || '1');

  const { data: eventos, isLoading: eventosLoading } = useQuery({
    queryKey: ['eventos-municipalidad', municipalidadId],
    queryFn: () => eventoService.getByMunicipalidad(municipalidadId),
  });

  const { data: cupones, isLoading: cuponesLoading } = useQuery({
    queryKey: ['cupones-municipalidad', municipalidadId],
    queryFn: () => cuponService.getByMunicipalidad(municipalidadId),
  });

  const nombreMunicipalidad = 
    municipalidadId === 1 ? 'San Ramón' :
    municipalidadId === 2 ? 'Palmares' : 'Naranjo';

  if (eventosLoading || cuponesLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">{nombreMunicipalidad}</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Eventos */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Eventos</h2>
          {eventos && eventos.length > 0 ? (
            <div className="space-y-4">
              {eventos.map((evento: Evento) => (
                <div key={evento.id} className="bg-white p-4 rounded-lg shadow">
                  <div className="flex items-center mb-2">
                    <Calendar className="w-5 h-5 text-blue-600 mr-2" />
                    <h3 className="text-lg font-semibold">{evento.nombre}</h3>
                  </div>
                  <p className="text-gray-600 mb-2">{evento.descripcion}</p>
                  <Link 
                    to={`/evento/${evento.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    Ver detalles →
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No hay eventos disponibles</p>
          )}
        </div>

        {/* Cupones */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Cupones</h2>
          {cupones && cupones.length > 0 ? (
            <div className="space-y-4">
              {cupones.map((cupon: Cupon) => (
                <div key={cupon.id} className="bg-white p-4 rounded-lg shadow">
                  <div className="flex items-center mb-2">
                    <Ticket className="w-5 h-5 text-green-600 mr-2" />
                    <h3 className="text-lg font-semibold">{cupon.titulo}</h3>
                  </div>
                  <p className="text-gray-600 mb-2">{cupon.informacion}</p>
                  <Link 
                    to={`/cupon/${cupon.id}`}
                    className="text-green-600 hover:underline"
                  >
                    Ver detalles →
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No hay cupones disponibles</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MunicipalidadPage;