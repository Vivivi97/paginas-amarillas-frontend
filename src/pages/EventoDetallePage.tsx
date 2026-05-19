import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { eventoService } from '@/services';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { Calendar, MapPin, Clock, DollarSign} from 'lucide-react';


const EventoDetallePage: React.FC = () => {
  const { id } = useParams();
  const eventoId = parseInt(id || '1');

  const { data: evento, isLoading } = useQuery({
    queryKey: ['evento', eventoId],
    queryFn: () => eventoService.getById(eventoId),
  });

  if (isLoading) return <LoadingSpinner />;
  if (!evento) return <div>Evento no encontrado</div>;

return (
    <div className="container mx-auto p-4 max-w-6xl">
      <h1 className="text-3xl font-bold mb-6">Páginas Amarillas Web Occidente</h1>
      
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Grid de 2 columnas: izquierda información, derecha imagen */}
        <div className="grid md:grid-cols-2 gap-0">
          
          {/* Columna Izquierda - Información */}
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">{evento.nombre}</h2>
            
            <div className="space-y-4">
              {/* Detalles en formato vertical */}
              <div className="space-y-3">
                <div className="flex items-start">
                  <Calendar className="w-5 h-5 text-gray-600 mr-2 mt-0.5" />
                  <div>
                    <strong>Fecha:</strong> 
                    <p className="text-gray-700">{new Date(evento.fechaEvento || '').toLocaleDateString('es-CR')}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Clock className="w-5 h-5 text-gray-600 mr-2 mt-0.5" />
                  <div>
                    <strong>Hora:</strong> 
                    <p className="text-gray-700">{evento.hora || 'No especificada'}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-gray-600 mr-2 mt-0.5" />
                  <div>
                    <strong>Ubicación:</strong> 
                    <p className="text-gray-700">{evento.ubicacion}</p>
                  </div>
                </div>
                
                {evento.precio && evento.precio > 0 && (
                  <div className="flex items-start">
                    <DollarSign className="w-5 h-5 text-gray-600 mr-2 mt-0.5" />
                    <div>
                      <strong>Precio:</strong> 
                      <p className="text-2xl font-bold text-green-600">₡{evento.precio.toLocaleString('es-CR')}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Descripción */}
              <div className="mt-6 pt-4 border-t">
                <h3 className="font-bold text-lg mb-3">Descripción:</h3>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {evento.descripcion}
                </p>
              </div>

              {/* Botón de acción */}
              <div className="mt-6 flex gap-4">
                <Link 
                  to={`/municipalidad/${evento.municipalidadId}`}
                  className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Ver más eventos de {evento.municipalidadNombre}
                </Link>
              </div>
            </div>
          </div>

          {/* Columna Derecha - Imagen */}
          <div className="bg-gray-100">
            {evento.imagenUrl ? (
              <img 
                src={evento.imagenUrl} 
                alt={evento.nombre}
                className="w-full h-full object-cover"
                style={{ minHeight: '400px' }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/placeholder-event.jpg';
                }}
              />
            ) : (
              <div className="w-full h-full min-h-[400px] bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                <Calendar className="w-20 h-20 text-white opacity-50" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventoDetallePage;