import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { cuponService } from '@/services';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { Ticket, Store, Phone, MapPin, Calendar, Star } from 'lucide-react';
import toast from 'react-hot-toast';

const CuponDetallePage: React.FC = () => {
  const { id } = useParams();
  const cuponId = parseInt(id || '1');

  const { data: cupon, isLoading } = useQuery({
    queryKey: ['cupon', cuponId],
    queryFn: () => cuponService.getById(cuponId),
  });

  const handleDownload = async () => {
    try {
      const response = await cuponService.download(cuponId);
      toast.success('¡Cupón descargado!');
      
      // Si la respuesta incluye un PDF en base64, lo descargamos
      if (response.pdfBase64) {
        const link = document.createElement('a');
        link.href = `data:application/pdf;base64,${response.pdfBase64}`;
        link.download = `cupon-${cuponId}.pdf`;
        link.click();
      }
    } catch (error) {
      toast.error('Error al descargar el cupón');
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (!cupon) return <div>Cupón no encontrado</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Páginas Amarillas Web Occidente</h1>
      
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-6">
          <div className="flex items-center mb-4">
            <Ticket className="w-8 h-8 text-green-600 mr-3" />
            <h2 className="text-2xl font-bold">{cupon.titulo}</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-bold mb-2">Información:</h3>
                <p className="text-gray-700">{cupon.informacion}</p>
              </div>
              
              {cupon.comoUsar && (
                <div>
                  <h3 className="font-bold mb-2">Cómo usar:</h3>
                  <p className="text-gray-700">{cupon.comoUsar}</p>
                </div>
              )}
              
              <div className="flex items-center">
                <Calendar className="w-5 h-5 text-gray-600 mr-2" />
                <span><strong>Válido hasta:</strong> {new Date(cupon.validoHasta).toLocaleDateString('es-CR')}</span>
              </div>
              
              <div className="flex items-center">
                <Star className="w-5 h-5 text-gray-600 mr-2" />
                <span><strong>Valoración:</strong> {'★'.repeat(cupon.valoracion)}{'☆'.repeat(5-cupon.valoracion)}</span>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-bold">Información del Negocio:</h3>
              
              <div className="flex items-center">
                <Store className="w-5 h-5 text-gray-600 mr-2" />
                <span>{cupon.negocioNombre}</span>
              </div>
              
              {cupon.negocioDireccion && (
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-gray-600 mr-2" />
                  <span>{cupon.negocioDireccion}</span>
                </div>
              )}
              
              {cupon.negocioTelefono && (
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-gray-600 mr-2" />
                  <span>{cupon.negocioTelefono}</span>
                </div>
              )}
              
              <div className="mt-4">
                <p className="text-sm text-gray-500">
                  <strong>Disponibles:</strong> {cupon.disponibles}
                </p>
              </div>
            </div>
          </div>
          
          <div className="mt-6 flex gap-4">
            <Link 
              to={`/municipalidad/${cupon.municipalidadId}`}
              className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700"
            >
              Volver
            </Link>
            <button
              onClick={handleDownload}
              disabled={cupon.disponibles === 0}
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 disabled:bg-green-300"
            >
              {cupon.disponibles === 0 ? 'Agotado' : 'Descargar Cupón'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CuponDetallePage;