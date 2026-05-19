import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { eventoService, cuponService } from '@/services';
import { Evento, Cupon } from '@/types';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { Calendar, Ticket, Star } from 'lucide-react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const HomePage: React.FC = () => {
  const { data: eventosDestacados, isLoading: eventosLoading } = useQuery({
    queryKey: ['eventos-destacados'],
    queryFn: () => eventoService.getDestacados(),
  });

  const { data: cuponesRecientes, isLoading: cuponesLoading } = useQuery({
    queryKey: ['cupones-recientes'],
    queryFn: () => cuponService.getAll(),
  });

  if (eventosLoading || cuponesLoading) {
    return <LoadingSpinner />;
  }

  const municipalidades = [
    { id: 1, nombre: 'San Ramón', descripcion: 'Ciudad de los poetas y la universidad', icono: '🏛️' },
    { id: 2, nombre: 'Palmares', descripcion: 'Tierra de tradición y cultura', icono: '🎉' },
    { id: 3, nombre: 'Naranjo', descripcion: 'Corazón del café costarricense', icono: '☕' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section con imagen de fondo */}
      <div className="relative text-white py-20 bg-cover bg-center bg-fixed" 
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
          }}>
        {/* Overlay oscuro para mejorar legibilidad */}
        <div className="absolute inset-0 bg-black/50"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4 animate-fade-in">Páginas Amarillas Web Occidente</h1>
          <p className="text-xl animate-slide-up">Descubre eventos y cupones en tu comunidad</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto mt-16">
            {municipalidades.map((municipio) => (
              <Link
                key={municipio.id}
                to={`/municipalidad/${municipio.id}`}
                className="group bg-white/10 backdrop-blur-sm rounded-xl p-5 hover:bg-white/20 transition-all duration-300 hover:transform hover:scale-105 border border-white/20"
              >
                <div className="text-center">
                  <div className="text-4xl mb-2">{municipio.icono}</div>
                  <h3 className="text-lg font-semibold mb-1">{municipio.nombre}</h3>
                  <p className="text-sm text-blue-100 line-clamp-2">{municipio.descripcion}</p>
                </div>
              </Link>
            ))}
          </div>
      </div>

      {/* Recent Coupons Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Cupones Recientes</h2>

          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={3}
            autoplay={{ delay: 3000 }}
            loop={true}
            navigation
            pagination={{ clickable: true }}
            speed={800}
          >
            {cuponesRecientes?.slice(0, 6).map((cupon: Cupon) => (
              <SwiperSlide key={cupon.id}>
                <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center mb-4">
                    <Ticket className="w-5 h-5 text-green-600 mr-2" />
                    <h3 className="text-xl font-semibold text-gray-900">{cupon.titulo}</h3>
                  </div>

                  <p className="text-gray-600 mb-4 line-clamp-2">{cupon.informacion}</p>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < cupon.valoracion ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">{cupon.disponibles} disponibles</span>
                  </div>

                  <div className="text-sm text-gray-500 mb-4">
                    Válido hasta: {new Date(cupon.validoHasta).toLocaleDateString('es-CR')}
                  </div>

                  <Link
                    to={`/cupon/${cupon.id}`}
                    className="inline-block w-full text-center bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                  >
                    Ver Cupón
                  </Link>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Featured Events Section */}
<section className="py-12">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-3xl font-bold text-gray-900 mb-8">Eventos Destacados</h2>
    
    <div className="grid grid-cols-1 gap-8">
      {eventosDestacados?.slice(0, 6).map((evento: Evento) => (
        <div key={evento.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
          <div className="flex flex-col md:flex-row">
            {/* Imagen del evento - Izquierda */}
            {evento.imagenUrl ? (
              <div className="md:w-1/3 h-48 md:h-auto">
                <img 
                  src={evento.imagenUrl} 
                  alt={evento.nombre}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/placeholder-event.jpg';
                  }}
                />
              </div>
            ) : (
              <div className="md:w-1/3 h-48 md:h-auto bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center">
                <Calendar className="w-12 h-12 text-white" />
              </div>
            )}
            
            {/* Contenido del evento - Derecha */}
            <div className="p-6 md:w-2/3">
              <div className="flex items-center mb-3">
                <Calendar className="w-5 h-5 text-blue-600 mr-2" />
                <h3 className="text-xl font-semibold text-gray-900">{evento.nombre}</h3>
              </div>
              
              <p className="text-gray-600 mb-4 line-clamp-2">{evento.descripcion}</p>
              
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-500">
                    📍 {evento.municipalidadNombre}
                  </span>
                  {evento.fechaEvento && (
                    <span className="text-sm text-gray-500">
                      📅 {new Date(evento.fechaEvento).toLocaleDateString('es-CR')}
                    </span>
                  )}
                </div>
                {evento.precio && evento.precio > 0 && (
                  <span className="text-xl font-bold text-green-600">
                    ₡{evento.precio.toLocaleString('es-CR')}
                  </span>
                )}
              </div>
              
              <div className="mt-4">
                <Link
                  to={`/evento/${evento.id}`}
                  className="inline-block bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Ver Evento
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
      
    </div>
  );
};

export default HomePage;
